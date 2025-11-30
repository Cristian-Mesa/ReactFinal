# 📖 COSMIC VOYAGER - Documentación Completa del Proyecto

## 🌌 Descripción General

**COSMIC VOYAGER** es una aplicación web temática del espacio construida con **Next.js 14**, **shadcn/ui**, y la **API de NASA**. La aplicación permite explorar imágenes del espacio, información de planetas, favoritos guardados, y más.

### Stack Tecnológico
- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Almacenamiento**: Zustand (estado local con persistencia)
- **UI**: shadcn/ui, Lucide React (iconos)
- **API Externa**: NASA API (APOD, Image Search)
- **Hosting**: Replit (Next.js mode)

---

## 📁 Estructura del Proyecto

```
cosmic-voyager/
├── app/                           # Páginas de Next.js
│   ├── page.tsx                  # Página principal (Control de Misión)
│   ├── layout.tsx                # Layout raíz
│   ├── globals.css               # Estilos globales
│   ├── auth/
│   │   ├── login/page.tsx        # Página de login
│   │   └── register/page.tsx     # Página de registro
│   ├── gallery/page.tsx          # Galería de imágenes NASA
│   ├── solar-system/page.tsx     # Explorador de 8 planetas
│   └── profile/page.tsx          # Perfil de usuario
│
├── lib/                           # Lógica compartida
│   ├── auth-store.ts             # Store Zustand - Autenticación (visual)
│   ├── favorites-store.ts        # Store Zustand - Favoritos
│   ├── nasa.ts                   # Funciones API de NASA
│   └── utils.ts                  # Utilidades generales
│
├── components/
│   ├── layout/
│   │   └── app-layout.tsx        # Layout principal con sidebar
│   ├── ui/
│   │   └── space-background.tsx  # Fondo animado de espacio
│   └── Navbar.tsx                # Barra de navegación
│
└── package.json                   # Dependencias y scripts
```

---

## 🚀 Cómo Ejecutar el Proyecto

### 1. **Desarrollo Local**
```bash
npm run dev
# O con yarn
yarn dev
```
La aplicación estará disponible en: **http://localhost:3000**

### 2. **Producción**
```bash
npm run build
npm start
```

### 3. **Scripts Disponibles**
```bash
npm run dev       # Ejecutar en modo desarrollo
npm run build     # Compilar para producción
npm start         # Iniciar servidor de producción
npm run lint      # Verificar código
```

---

## 🔐 Autenticación

### Sistema de Autenticación Visual
La aplicación usa autenticación **visual sin base de datos**. Los datos se almacenan en **Zustand** con persistencia en `localStorage`.

**Archivo**: `lib/auth-store.ts`

```typescript
const useAuth = () => {
  // register(username, email, password) - Crear nueva cuenta
  // login(email, password) - Iniciar sesión
  // logout() - Cerrar sesión
  // user - Objeto del usuario actual
}
```

### Flujo de Autenticación
1. Usuario se registra en `/auth/register`
2. Datos se guardan en Zustand + localStorage
3. Usuario inicia sesión en `/auth/login`
4. Se redirige a `/` si está autenticado
5. Si no está autenticado, se muestra landing page con botones Login/Register

---

## 🎨 Páginas y Funcionalidades

### 📊 **1. Control de Misión** (`/`)
**Página Principal - Dashboard de Misión**

**Componentes:**
- Estadísticas en tiempo real (4 tarjetas)
- Imagen astronómica del día (APOD) de NASA
- Hechos espaciales que cambian cada 10 segundos
- Misiones espaciales activas (JWST, ISS, Curiosity, Parker Solar Probe)
- Información detallada de la imagen actual
- Acceso rápido a otras secciones

**Características:**
- ❤️ Guardar/Eliminar de favoritos
- 🔗 Descargar imagen en alta resolución
- 📱 Diseño responsive (mobile/desktop)

### 🖼️ **2. Galería Espacial** (`/gallery`)
**Explorador de imágenes NASA**

**Funcionalidades:**
- 🔍 Búsqueda en tiempo real de imágenes NASA
- Filtros por palabra clave (nebulosa, galaxia, planeta, etc.)
- Modal expandible con detalles completos
- Palabras clave extraídas de cada imagen
- Información del centro espacial
- Fecha de creación
- ❤️ Sistema de favoritos integrado

**Archivo**: `app/gallery/page.tsx`

### 🪐 **3. Sistema Solar** (`/solar-system`)
**Explorador Interactivo de 8 Planetas**

**Planetas Incluidos:**
- Mercurio ☿️
- Venus ♀️
- Tierra 🌍
- Marte ♂️
- Júpiter ♃
- Saturno ♄
- Urano ♅
- Neptuno ♆

**Información por Planeta:**
- Diámetro en km
- Distancia al Sol
- Temperatura promedio
- Descripción detallada
- Características especiales (3-4 puntos)
- Hechos curiosos únicos

**Archivo**: `app/solar-system/page.tsx`

### 👤 **4. Mi Perfil** (`/profile`)
**Gestión de Cuenta y Favoritos**

**Secciones:**
- Avatar personalizado con iniciales
- Información del usuario
- Total de descubrimientos guardados
- Galería de favoritos con vista previa
- Información de cada favorito (tipo, fecha)
- Botón "Abortar Misión" (logout)

**Archivo**: `app/profile/page.tsx`

### 🔐 **5. Autenticación**

#### Login (`/auth/login`)
- Campos: Email y Contraseña
- Validación de credenciales
- Redirección a home si es exitoso
- Links a registro

#### Register (`/auth/register`)
- Campos: Usuario, Email, Contraseña
- Validación de datos
- Almacenamiento en Zustand
- Redirección a home después del registro

---

## 🛠️ Librerías y Utilidades

### `lib/auth-store.ts` - Sistema de Autenticación

```typescript
useAuth() - Hook principal
├── user: User | null          // Usuario actual
├── isLoading: boolean         // Estado de carga
├── login(email, password)     // Iniciar sesión
├── register(username, email, password) // Registrarse
└── logout()                   // Cerrar sesión
```

### `lib/favorites-store.ts` - Gestión de Favoritos

```typescript
useFavorites() - Hook para favoritos
├── favorites: Favorite[]      // Array de favoritos
├── addFavorite(item)         // Agregar a favoritos
├── removeFavorite(id)        // Eliminar de favoritos
└── isFavorite(id)            // Verificar si existe
```

### `lib/nasa.ts` - API de NASA

```typescript
getAPOD(date?: string)        // Obtener imagen del día
searchNasaImages(query)       // Buscar imágenes

// Constantes
NASA_API_KEY = "hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI"
NASA_API_BASE = "https://api.nasa.gov"
```

---

## 🎨 Diseño y Temas

### Colores Temáticos
- **Azul Primario**: `#3B82F6` (rgb(59, 130, 246))
- **Cyan Secundario**: `#06B6D4` (rgb(6, 182, 212))
- **Rojo Acentos**: `#EF4444` (para favoritos)
- **Slate Fondo**: Gradientes con tones de `#0F172A` a `#1E293B`

### Tipografía
- **Headings**: Bold, tracking-wide
- **Body**: Regular, leading-relaxed
- **Botones**: Semibold, redondeados (rounded-lg)

### Componentes UI
- Tarjetas con `bg-slate-800/50` y `backdrop-blur`
- Bordes sutiles con `border-slate-700`
- Efectos hover suave (scale, color)
- Gradientes de vidrio (glassmorphic)

---

## 📡 Flujo de Datos

### 1. Autenticación
```
Usuario → /auth/register → Zustand (localStorage) → Redirige a /
```

### 2. Favoritos
```
Usuario → Click ❤️ → useFavorites() → Zustand (localStorage) → UI actualiza
```

### 3. Imágenes NASA
```
NASA API → lib/nasa.ts → Components → Display en UI
```

### 4. Navegación
```
Next.js Link → usePathname() → AppLayout identifica ruta → Sidebar actualiza
```

---

## 🔧 Variables de Entorno

No se requieren variables de entorno especiales. La clave de API de NASA está hardcodeada en `lib/nasa.ts`:

```javascript
const NASA_API_KEY = "hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI";
```

---

## 📱 Funcionalidades Principales

### ✨ Características Implementadas

✅ **Autenticación Visual**
- Login/Register sin base de datos
- Persistencia con localStorage
- Validación de credenciales

✅ **API de NASA Integrada**
- Astronomy Picture of the Day (APOD)
- Búsqueda de imágenes
- Información detallada

✅ **Sistema de Favoritos**
- Guardar/Eliminar favoritos
- Persistencia en localStorage
- Galería de favoritos en perfil

✅ **Interfaz Interactiva**
- Explorador de 8 planetas
- Modal para imágenes
- Sidebar con navegación
- Fondo animado de espacio

✅ **Diseño Responsivo**
- Mobile-first
- Grid layouts adaptativos
- Touch-friendly

---

## 🐛 Troubleshooting

### Problema: Favoritos no se guardan
**Solución**: Verifica que localStorage esté habilitado en el navegador.

### Problema: API de NASA no responde
**Solución**: Comprueba tu conexión a internet. La API tiene límite de 50 solicitudes por hora.

### Problema: Imágenes no cargan en galería
**Solución**: Algunos navegadores pueden bloquear imágenes. Verifica la consola del navegador.

---

## 📚 Recursos

- [Next.js Documentation](https://nextjs.org/docs)
- [NASA API Documentation](https://api.nasa.gov)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

## 📝 Notas de Desarrollo

- El estado se sincroniza con `localStorage` automáticamente
- Las imágenes se cargan con `lazy loading`
- Los hechos espaciales rotan cada 10 segundos
- Todos los iconos vienen de `lucide-react`
- El proyecto usa TypeScript para type safety

---

## 👨‍💻 Desarrollador

Creado en Replit con ❤️ para exploradores del espacio.

**Última actualización**: Noviembre 2025

---

¡Disfruta explorando el universo! 🚀🌌
