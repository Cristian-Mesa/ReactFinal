# 🏗️ COSMIC VOYAGER - Arquitectura Completa

## 📋 Índice
1. [Visión General](#visión-general)
2. [Estructura de Carpetas](#estructura-de-carpetas)
3. [Flujo de Datos](#flujo-de-datos)
4. [Mapeo de Conexiones](#mapeo-de-conexiones)
5. [Llamadas a API NASA](#llamadas-a-api-nasa)
6. [Estado de la Aplicación](#estado-de-la-aplicación)

---

## 🎯 Visión General

**COSMIC VOYAGER** es una aplicación Next.js 14 que explora datos del espacio a través de las APIs públicas de NASA. La arquitectura sigue el patrón **SENA** con separación clara entre componentes, servicios, estado y datos.

```
Usuario → Página (page.tsx) → Componentes (components) → Stores (Zustand) → Servicios (API) → NASA
```

---

## 📁 Estructura de Carpetas

### `src/app/` - Next.js App Router
El router de Next.js 14 que define las rutas de la aplicación.

```
src/app/
├── layout.tsx              # Layout raíz (html, body)
├── page.tsx                # HOME - Dashboard principal con APOD
├── globals.css             # Estilos globales
├── (auth)/                 # Grupo de rutas de autenticación (sin cambiar URL)
│   ├── layout.tsx         # Layout para auth (opcional)
│   ├── login/page.tsx     # 🔗 Formulario de login
│   └── register/page.tsx  # 🔗 Formulario de registro
└── (content)/             # Grupo de rutas de contenido
    ├── gallery/page.tsx   # 🔗 GALERÍA DE IMÁGENES
    ├── solar-system/page.tsx  # 🔗 SISTEMA SOLAR
    ├── profile/page.tsx   # 🔗 PERFIL DE USUARIO
    └── favorites/page.tsx # 🔗 MIS FAVORITOS
```

**¿Por qué grupos?** Los paréntesis `(auth)` y `(content)` son grupos que NO aparecen en la URL:
- `/login` → `(auth)/login/`
- `/gallery` → `(content)/gallery/`

**Páginas Conectadas (🔗):**
- `LOGIN` → Importa `LoginForm` de features → Usa `useAuthStore`
- `REGISTER` → Importa `RegisterForm` de features → Usa `useAuthStore`
- **GALLERY** → Llama directamente a `searchImagesService` → **LLAMADA API #1**
- **HOME** → Llama a `getAPODService` → **LLAMADA API #2**
- **SOLAR SYSTEM** → Datos estáticos (sin API)
- **PROFILE** → Lee de `useAuthStore`
- **FAVORITES** → Lee de `useFavorites`

---

### `src/components/` - Componentes Reutilizables

```
src/components/
├── ui/                      # Componentes primitivos (base de todo)
│   ├── Button.tsx          # Botón reutilizable
│   ├── Card.tsx            # Contenedor con estilos
│   ├── space-background.tsx # 🌌 Fondo estrellado animado
│   
└── layout/                  # Componentes de estructura
    ├── Navbar.tsx          # Barra de navegación
    ├── Footer.tsx          # Pie de página
    └── app-layout.tsx      # 🔗 LAYOUT PRINCIPAL
```

#### **`app-layout.tsx`** (MÁS IMPORTANTE)
Este es el wrapper principal que usan todas las páginas de `(content)`:

```tsx
// Importa: useAuthStore, SpaceBackground
// Usa: usePathname() para saber qué ruta está activa
// Renderiza: Sidebar de navegación + main content + user info

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { logout, user } = useAuthStore(); // 🔗 Conecta con store de auth
  const pathname = usePathname(); // Obtiene ruta actual
  
  return (
    <SidebarProvider>
      <Sidebar>
        {/* Botones de navegación que usan pathname para destacar activo */}
      </Sidebar>
      <main>{children}</main>
    </SidebarProvider>
  );
}
```

**Importado por:**
- `src/app/(content)/gallery/page.tsx`
- `src/app/(content)/solar-system/page.tsx`
- `src/app/(content)/profile/page.tsx`
- `src/app/(content)/favorites/page.tsx`
- `src/app/page.tsx` (HOME)

---

### `src/features/` - Componentes de Dominio

```
src/features/
├── auth/
│   ├── LoginForm.tsx      # 🔗 Formulario interactivo de login
│   └── RegisterForm.tsx   # 🔗 Formulario interactivo de registro
│
└── dashboard/
    └── DashboardChart.tsx # Componente de estadísticas
```

#### **`LoginForm.tsx`**
```tsx
// Importa: useAuthStore, useRouter
// Estado local: username, password
// Acción: Cuando presiona botón → useAuthStore.login() → redirect a /

export function LoginForm() {
  const { login } = useAuthStore(); // 🔗 Conecta con auth store
  const router = useRouter();
  
  const handleSubmit = async (e) => {
    await login(username, password); // Guarda en store + localStorage
    router.push("/"); // Redirige a home
  };
}
```

**Importado por:**
- `src/app/(auth)/login/page.tsx`

#### **`RegisterForm.tsx`**
```tsx
// Similar a LoginForm pero usa register() en lugar de login()
```

**Importado por:**
- `src/app/(auth)/register/page.tsx`

---

### `src/stores/` - Estado Global (Zustand + localStorage)

```
src/stores/
├── auth-store.ts       # 🔑 ESTADO DE AUTENTICACIÓN
└── favorites-store.ts  # ❤️  ESTADO DE FAVORITOS
```

#### **`auth-store.ts`**
```tsx
// Estado global de usuario logueado
interface AuthState {
  user: User | null;           // { id, username, email, role }
  isAuthenticated: boolean;    // true/false
  isLoading: boolean;          // mientras se loguea
  login: (username, password) => Promise<void>;    // Guarda usuario
  register: (username, email, password) => Promise<void>;
  logout: () => void;          // Borra usuario
}

// Persistencia: Usa middleware persist() de Zustand
// → Los datos se guardan en localStorage con key 'cosmic-auth'
// → Se recuperan al recargar la página
```

**Usado por:**
- `src/app/page.tsx` (verificar si hay usuario para mostrar login)
- `src/components/layout/app-layout.tsx` (mostrar nombre de usuario)
- `src/features/auth/LoginForm.tsx` (guardar login)
- `src/features/auth/RegisterForm.tsx` (guardar registro)
- `src/hooks/useAuth.ts` (hook personalizado)

#### **`favorites-store.ts`**
```tsx
// Estado global de imágenes favoritas
interface FavoritesState {
  favorites: Favorite[];       // Array de items favoritos
  addFavorite: (item) => void;       // Agrega a favoritos
  removeFavorite: (id) => void;      // Quita de favoritos
  isFavorite: (id) => boolean;       // Verifica si es favorito
}

// Persistencia: localStorage con key 'cosmic-favorites'
```

**Usado por:**
- `src/app/page.tsx` (guardar APOD favorito)
- `src/app/(content)/gallery/page.tsx` (guardar imágenes favoritas)
- `src/hooks/useFavorites.ts` (hook personalizado)

---

### `src/services/` - Servicios y Llamadas API

```
src/services/
├── nasa.service.ts    # 🚀 API CALLS A NASA
└── apiClient.ts       # Cliente HTTP genérico
```

#### **`nasa.service.ts`** (CRÍTICO - Aquí están las llamadas a NASA API)

```tsx
// Configuración de API
const API_KEY = process.env.NEXT_PUBLIC_NASA_API_KEY || '...';
const BASE_URL = 'https://api.nasa.gov';
const IMAGES_URL = 'https://images-api.nasa.gov';

// ═════════════════════════════════════════════════════════════
// 🌍 LLAMADA #1: APOD (Astronomy Picture of the Day)
// ═════════════════════════════════════════════════════════════
export const getAPODService = async (date?: string) => {
  const params = new URLSearchParams({ api_key: API_KEY, ...(date && { date }) });
  const res = await fetch(`${BASE_URL}/planetary/apod?${params}`);
  return res.json();
  // Endpoint: https://api.nasa.gov/planetary/apod?api_key=XXX&date=2024-12-01
  // Respuesta: { title, explanation, url, media_type, copyright, ... }
};

// ═════════════════════════════════════════════════════════════
// 🖼️  LLAMADA #2: Image Search (Búsqueda en archivo de NASA)
// ═════════════════════════════════════════════════════════════
export const searchImagesService = async (query: string, page = 1) => {
  const params = new URLSearchParams({ q: query, media_type: 'image', page: page.toString() });
  const res = await fetch(`${IMAGES_URL}/search?${params}`);
  return res.json();
  // Endpoint: https://images-api.nasa.gov/search?q=nebula&media_type=image&page=1
  // Respuesta: { collection: { items: [...] } }
};
```

**Importado por:**
- `src/app/page.tsx` → `getAPODService()` → **LLAMADA #1: APOD**
- `src/app/(content)/gallery/page.tsx` → `searchImagesService()` → **LLAMADA #2: Search**

#### **`apiClient.ts`**
```tsx
// Cliente HTTP genérico para futuras APIs (no usado actualmente)
export const apiClient = {
  get: (url) => fetch(`${API_BASE_URL}${url}`),
  post: (url, data) => fetch(`${API_BASE_URL}${url}`, { method: "POST", body: JSON.stringify(data) }),
  // ... otros métodos
};
```

---

### `src/hooks/` - Hooks Personalizados

```
src/hooks/
├── useAuth.ts         # Wrapper de useAuthStore
├── useFavorites.ts    # Wrapper de favorites
└── useNasa.ts         # Hook para manejar estado de API NASA
```

#### **`useAuth.ts`**
```tsx
export const useAuth = () => {
  const { user, login, logout, register, isLoading, isAuthenticated } = useAuthStore();
  return { user, login, logout, register, isLoading, isAuthenticated };
};
// Simplifica acceso a auth store
// Útil si quieres extraer lógica del componente
```

#### **`useFavorites.ts`**
```tsx
export const useFavorites = () => {
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavoritesStore();
  return { favorites, addFavorite, removeFavorite, isFavorite, totalFavorites: favorites.length };
};
```

#### **`useNasa.ts`** (Para API calls con estado)
```tsx
export const useNasa = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState(null);

  const fetchAPOD = async (date?: string) => {
    setLoading(true);
    try {
      const result = await getAPODService(date);
      setData(result);
      return result;
    } finally {
      setLoading(false);
    }
  };
  
  return { loading, error, data, fetchAPOD, searchImages };
};
// Maneja loading, error, data para API NASA
// Disponible pero gallery/home no lo usan (llaman directamente al service)
```

---

### `src/types/` - Tipos TypeScript

```
src/types/
├── index.ts          # Exports de todos los tipos
├── nasa.types.ts     # Tipos de respuestas NASA
├── user.types.ts     # User, AuthState, AuthContextType
├── common.types.ts   # Favorite, LoadingState
├── gallery.types.ts  # GalleryFilters, GalleryState
└── profile.types.ts  # ProfileData, ProfileUpdatePayload
```

**Cada página/componente importa los tipos que necesita:**
```tsx
import type { Favorite } from '@/types/common.types';
import type { NasaImageItem } from '@/types/nasa.types';
```

---

### `src/lib/` - Utilidades y Configuración

```
src/lib/
├── utils.ts    # Funciones helper (cn, formatDate, truncate, generateId)
├── db.ts       # Configuración de BD (placeholder para futuro)
└── actions.ts  # Server actions de Next.js (placeholder)
```

---

## 🔄 Flujo de Datos

### **Flujo 1: Autenticación (Login)**

```
Usuario en /login
    ↓
LoginForm.tsx
    ↓ (submit)
useAuthStore.login(username, password)
    ↓
Zustand Store
    ↓
localStorage ('cosmic-auth')
    ↓
router.push("/")
    ↓
Home (app/page.tsx)
    ↓
Verifica useAuthStore.user → Si existe, muestra dashboard
```

**Archivos involucrados:**
1. `src/app/(auth)/login/page.tsx` - Página
2. `src/features/auth/LoginForm.tsx` - Formulario
3. `src/stores/auth-store.ts` - Guarda en store
4. `localStorage` - Persistencia
5. `src/app/page.tsx` - Verifica autenticación

---

### **Flujo 2: Obtener APOD (Astronomy Picture of the Day)**

```
Home (/app/page.tsx)
    ↓
useEffect(() => fetchToday(), [])
    ↓
getAPODService()
    ↓
fetch("https://api.nasa.gov/planetary/apod?api_key=...")
    ↓
NASA API (🚀 LLAMADA #1)
    ↓
Respuesta JSON
    ↓
setApod(data)
    ↓
Renderiza imagen con <img src={apod.url} />
```

**Archivos involucrados:**
1. `src/app/page.tsx` - Página home
2. `src/services/nasa.service.ts` - Función `getAPODService`
3. `nasa.gov/planetary/apod` - API externa

**Estado visual:**
- While loading: `Loader` icon gira
- Error: `console.error()`
- Success: Muestra imagen APOD

---

### **Flujo 3: Agregar APOD a Favoritos**

```
Usuario hace click en ❤️ en APOD
    ↓
toggleFavorite(apod)
    ↓
if (isFavorite(apod.date)) {
  removeFavorite(apod.date)  // Quita
} else {
  addFavorite({...})         // Agrega
}
    ↓
useFavorites store
    ↓
localStorage ('cosmic-favorites')
    ↓
Corazón se vuelve rojo ❤️
```

**Archivos involucrados:**
1. `src/app/page.tsx` - Click handler
2. `src/stores/favorites-store.ts` - Guardado
3. `localStorage` - Persistencia
4. `src/app/(content)/favorites/page.tsx` - Muestra lista

---

### **Flujo 4: Buscar Imágenes en Galería**

```
Usuario en /gallery
    ↓
Usa formulario de búsqueda
    ↓
handleSearch(inputValue)
    ↓
fetchImages(query)
    ↓
searchImagesService(query)
    ↓
fetch("https://images-api.nasa.gov/search?q=nebula&...")
    ↓
NASA API (🚀 LLAMADA #2)
    ↓
Respuesta JSON { collection: { items: [...] } }
    ↓
setImages(res.collection.items)
    ↓
Grid de imágenes
    ↓
Usuario puede agregar a favoritos
```

**Archivos involucrados:**
1. `src/app/(content)/gallery/page.tsx` - Página
2. `src/services/nasa.service.ts` - Función `searchImagesService`
3. `images-api.nasa.gov/search` - API externa
4. `src/stores/favorites-store.ts` - Guardar favoritos

---

## 📡 Mapeo de Conexiones

### **Dependencias Entre Archivos**

```
src/app/page.tsx (HOME)
  ├── imports → src/stores/auth-store.ts (user)
  ├── imports → src/stores/favorites-store.ts (addFavorite, etc)
  ├── imports → src/services/nasa.service.ts (getAPODService)
  ├── imports → src/components/layout/app-layout.tsx
  └── imports → src/components/ui/space-background.tsx

src/app/(auth)/login/page.tsx
  ├── imports → src/features/auth/LoginForm.tsx
  ├── imports → src/components/ui/space-background.tsx
  └── (LoginForm importa useAuthStore)

src/components/layout/app-layout.tsx
  ├── imports → src/stores/auth-store.ts (user, logout)
  ├── imports → src/components/ui/space-background.tsx
  └── navItems → [dashboard, gallery, solar-system, profile]

src/app/(content)/gallery/page.tsx
  ├── imports → src/components/layout/app-layout.tsx
  ├── imports → src/stores/favorites-store.ts
  ├── imports → src/services/nasa.service.ts (searchImagesService)
  └── Renderiza →Imágenes con botones de favoritos

src/app/(content)/favorites/page.tsx
  ├── imports → src/components/layout/app-layout.tsx
  ├── imports → src/stores/auth-store.ts (verificar login)
  ├── imports → src/stores/favorites-store.ts (leer favoritos)
  └── Renderiza → Lista de favoritos guardados
```

---

## 🚀 Llamadas a API NASA

### **Lugar 1: HOME Page (`src/app/page.tsx`)**

```tsx
// Línea 7: importa service
import { getAPODService } from "@/services/nasa.service";

// Línea 54: Llama a NASA API para obtener APOD
const fetchToday = async () => {
  setLoading(true);
  const data = await getAPODService(); // 🚀 LLAMADA API #1
  setApod(data);
  setLoading(false);
};

// Línea 43-49: Ejecuta en mount
useEffect(() => {
  fetchToday();
  // ...
}, []);
```

**Ruta exacta:**
- **Función:** `getAPODService()` en `src/services/nasa.service.ts:5`
- **Endpoint:** `GET https://api.nasa.gov/planetary/apod`
- **Parámetros:** `api_key=hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI`
- **Respuesta:** `{ title, url, explanation, media_type, copyright, ... }`
- **Frecuencia:** 1 vez al montar el componente
- **Ubicación visual:** Banner principal de HOME

---

### **Lugar 2: Gallery Page (`src/app/(content)/gallery/page.tsx`)**

```tsx
// Línea 6: importa service
import { searchImagesService } from "@/services/nasa.service";

// Línea 22-31: Llama a NASA API para buscar imágenes
const fetchImages = async (query: string) => {
  setLoading(true);
  const res = await searchImagesService(query); // 🚀 LLAMADA API #2
  setImages(res.collection?.items || []);
  setLoading(false);
};

// Línea 34-40: Ejecuta cuando usuario hace submit
const handleSearch = (e: React.FormEvent) => {
  e.preventDefault();
  if (inputValue.trim()) {
    setSearchQuery(inputValue);
    fetchImages(inputValue);
  }
};
```

**Ruta exacta:**
- **Función:** `searchImagesService(query)` en `src/services/nasa.service.ts:17`
- **Endpoint:** `GET https://images-api.nasa.gov/search`
- **Parámetros:** `q={query}&media_type=image&page=1`
- **Respuesta:** `{ collection: { items: [ { data: [...], links: [...] } ] } }`
- **Frecuencia:** Cuando usuario hace búsqueda
- **Ubicación visual:** Grid de imágenes debajo del search bar

---

### **Resumen de Endpoints NASA**

| # | Función | Endpoint | Método | Parámetros | Ubicación |
|---|---------|----------|--------|-----------|-----------|
| 1 | `getAPODService()` | `https://api.nasa.gov/planetary/apod` | GET | `api_key`, `date?` | `src/services/nasa.service.ts:5` |
| 2 | `searchImagesService()` | `https://images-api.nasa.gov/search` | GET | `q`, `media_type`, `page` | `src/services/nasa.service.ts:17` |

---

## 🗂️ Estado de la Aplicación

### **Zustand Stores**

#### **Auth Store** (`src/stores/auth-store.ts`)
```tsx
// Guardado en localStorage con key: 'cosmic-auth'
{
  user: {
    id: "1234567890",
    username: "admin",
    email: "admin@nasa.gov",
    role: "admin"  // o "user"
  },
  isAuthenticated: true,
  isLoading: false
}
```

**Accedido desde:**
- `src/app/page.tsx` - Verificar si está logueado
- `src/components/layout/app-layout.tsx` - Mostrar nombre
- `src/features/auth/LoginForm.tsx` - Guardar login

---

#### **Favorites Store** (`src/stores/favorites-store.ts`)
```tsx
// Guardado en localStorage con key: 'cosmic-favorites'
{
  favorites: [
    {
      id: "nasa_id_1",
      title: "Hubble Deep Field",
      url: "https://images.nasa.gov/...",
      date: "2024-12-01",
      type: "apod",  // o "gallery"
      description: "...",
      media_type: "image"
    },
    // ... más favoritos
  ]
}
```

**Accedido desde:**
- `src/app/page.tsx` - Agregar APOD favorito
- `src/app/(content)/gallery/page.tsx` - Agregar/quitar favoritos
- `src/app/(content)/favorites/page.tsx` - Mostrar lista

---

## 🔌 Inyección de Dependencias

**NO se usa inyección de dependencias formal.** En su lugar:

1. **Stores Globales:** `useAuthStore()`, `useFavorites()` disponibles en cualquier componente
2. **Services Importados:** `getAPODService()` se importa donde se necesita
3. **Props:** Se pasan datos entre componentes padre-hijo

**Ventaja:** Código simple y directo sin abstracciones
**Desventaja:** Testing más difícil (pero opcional en proyecto demo)

---

## 🔐 Seguridad - Notas Importantes

⚠️ **Importante:**
- La API Key de NASA está en el código (`.env` o hardcodeada)
- Auth es MOCK (sin validación real en servidor)
- Los favoritos se guardan en localStorage (solo cliente)
- NO hay conexión a base de datos real

**Para producción:**
- Mover API Key a variable de entorno segura
- Implementar servidor de autenticación
- Usar base de datos persistente para favoritos
- Agregar CORS configuration en servidor

---

## 📚 Resumen Visual

```
USUARIO
  ↓
  ├─→ /login → LoginForm.tsx → useAuthStore.login() → localStorage
  ├─→ / (home) → Llama getAPODService() → 🚀 NASA API #1 → Renderiza APOD
  ├─→ /gallery → Llama searchImagesService() → 🚀 NASA API #2 → Grid de imágenes
  ├─→ /solar-system → Datos estáticos → Información de planetas
  ├─→ /profile → useAuthStore → Muestra perfil
  └─→ /favorites → useFavorites → Muestra lista de favoritos

STORES (Global)
  ├─ auth-store.ts → user, login, logout, register
  └─ favorites-store.ts → favorites, addFavorite, removeFavorite, isFavorite

SERVICES (API)
  └─ nasa.service.ts
      ├─ getAPODService() → NASA API endpoint #1
      └─ searchImagesService() → NASA API endpoint #2

COMPONENTS
  ├─ UI (Button, Card, SpaceBackground)
  ├─ Layout (Navbar, Footer, AppLayout)
  └─ Features (LoginForm, RegisterForm, DashboardChart)
```

---

## ✅ Verificación de Conexiones

Para verificar que todo está conectado:

1. **¿Puedo loguearme?**
   - ✅ `LoginForm.tsx` → `useAuthStore.login()` → `auth-store.ts`

2. **¿Se guarda el login?**
   - ✅ `auth-store.ts` usa `persist()` → localStorage `cosmic-auth`

3. **¿Puedo ver APOD en home?**
   - ✅ `src/app/page.tsx` → `getAPODService()` → NASA API

4. **¿Puedo buscar en galería?**
   - ✅ `src/app/(content)/gallery/page.tsx` → `searchImagesService()` → NASA API

5. **¿Puedo guardar favoritos?**
   - ✅ `useFavorites()` → `favorites-store.ts` → localStorage `cosmic-favorites`

6. **¿Los favoritos persisten?**
   - ✅ localStorage permite recuperar en recarga

---

## 🚀 Próximos Pasos (Opcionales)

Si quieres expandir la arquitectura:

1. **Agregar Base de Datos:**
   - Crear `src/lib/db.ts` con Drizzle ORM
   - Reemplazar localStorage con tablas SQL

2. **Servidor de Autenticación:**
   - Crear `/api/auth/login` route handler
   - Validar credenciales en servidor
   - Usar JWT o sesiones

3. **API Backend:**
   - Crear `/api/favorites` para guardar servidor-side
   - Crear `/api/users` para perfil de usuario
   - Proxy NASA API desde servidor (más seguro)

4. **Testing:**
   - Usar Jest + React Testing Library
   - Tests para componentes, stores, servicios

---

**Última actualización:** 2024-12-01
**Versión:** 1.0
**Estado:** ✅ Totalmente documentado y funcional
