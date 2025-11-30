# 🏗️ ESTRUCTURA DEL PROYECTO - COSMIC VOYAGER

Estructura basada en **Next.js 14 con organización profesional**.

---

## 📂 CARPETAS DEL PROYECTO

### **🎯 app/**
Rutas y páginas de Next.js (App Router)

```
app/
├── page.tsx              # Página principal (/)
├── layout.tsx            # Layout raíz del sitio
├── globals.css           # Estilos globales
├── auth/
│   ├── login/page.tsx   # Página de login
│   └── register/page.tsx # Página de registro
├── gallery/page.tsx      # Galería de imágenes NASA
├── solar-system/page.tsx # Explorador de planetas
└── profile/page.tsx      # Perfil del usuario
```

**¿Para qué?** Aquí van todas las rutas/páginas del sitio.

---

### **⚛️ components/**
Componentes React reutilizables

```
components/
├── layout/
│   └── app-layout.tsx    # Layout principal con sidebar
├── ui/
│   └── space-background.tsx # Fondo animado
├── Navbar.tsx            # Barra de navegación
└── FavoriteCard.tsx      # Tarjeta de favoritos
```

**¿Para qué?** Componentes que se reutilizan en varias páginas.

---

### **🪝 hooks/**
Custom React Hooks (funciones React personalizadas)

```
hooks/
├── useAuth.ts           # Hook para autenticación
├── useFavorites.ts      # Hook para favoritos
└── useNasa.ts           # Hook para llamadas a NASA API
```

**¿Para qué?** Encapsular lógica React reutilizable.

**Ejemplo:**
```typescript
// En hooks/useAuth.ts
export const useAuth = () => {
  const [user, setUser] = useState(null);
  return { user, setUser };
};

// En components/Navbar.tsx
const { user } = useAuth();
```

---

### **📦 lib/**
Funciones y utilidades compartidas

```
lib/
├── auth-store.ts        # Zustand store de autenticación
├── favorites-store.ts   # Zustand store de favoritos
├── nasa.ts              # Funciones API de NASA
└── utils.ts             # Utilidades generales
```

**¿Para qué?** Lógica de negocio reutilizable (no componentes).

---

### **🎨 features/**
Características/módulos completos (componentes + lógica)

```
features/
├── auth/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── types/
├── gallery/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── types/
└── profile/
    ├── components/
    ├── hooks/
    ├── services/
    └── types/
```

**¿Para qué?** Agrupar todo lo relacionado a una característica (componentes, hooks, servicios, tipos).

**Ejemplo estructura:**
```
features/gallery/
├── components/
│   ├── GalleryGrid.tsx
│   ├── ImageModal.tsx
│   └── SearchBar.tsx
├── hooks/
│   └── useGallerySearch.ts
├── services/
│   └── galleryService.ts
├── types/
│   └── gallery.types.ts
└── index.ts
```

---

### **🔗 services/**
Funciones que se conectan con APIs externas

```
services/
├── nasa/
│   ├── apod.service.ts      # Servicio APOD
│   ├── search.service.ts    # Servicio búsqueda
│   └── index.ts
├── auth/
│   ├── login.service.ts
│   └── register.service.ts
└── index.ts
```

**¿Para qué?** Abstraer la lógica de llamadas a APIs.

**Ejemplo:**
```typescript
// services/nasa/apod.service.ts
export const getAPODService = async (date?: string) => {
  const response = await fetch(`${NASA_API_BASE}/planetary/apod?...`);
  return response.json();
};

// components/Home.tsx
const data = await getAPODService();
```

---

### **🏪 stores/**
Estado global (Zustand, Redux, etc.)

```
stores/
├── auth.store.ts        # Estado de autenticación
├── favorites.store.ts   # Estado de favoritos
├── ui.store.ts          # Estado de UI (tema, sidebar, etc.)
└── index.ts
```

**¿Para qué?** Manejar estado que necesitan múltiples componentes.

**Ejemplo:**
```typescript
// stores/favorites.store.ts
export const useFavorites = create((set) => ({
  favorites: [],
  addFavorite: (item) => set(...),
  removeFavorite: (id) => set(...),
}));

// Component
const { favorites, addFavorite } = useFavorites();
```

---

### **📝 types/**
Definiciones de TypeScript (interfaces, types)

```
types/
├── user.types.ts        # Types de usuario
├── api.types.ts         # Types de APIs
├── nasa.types.ts        # Types de NASA
└── common.types.ts      # Types comunes
```

**¿Para qué?** Centralizar todas las definiciones de tipos.

**Ejemplo:**
```typescript
// types/user.types.ts
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
}
```

---

### **🌐 public/**
Archivos estáticos

```
public/
├── favicon.ico
├── logo.png
└── images/
    ├── hero.jpg
    └── background.png
```

**¿Para qué?** Guardar imágenes, iconos, y archivos que no cambian.

---

### **📦 node_modules/**
Dependencias instaladas (AUTO-GENERADA)

```
node_modules/  # NO EDITAR, se genera con npm install
```

---

## 🔧 ARCHIVOS DE CONFIGURACIÓN

### **.env**
PLANTILLA pública (qué variables necesita el proyecto)

```bash
# .env - PLANTILLA (VERSIONAR EN GIT)
NEXT_PUBLIC_NASA_API_KEY=
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

### **.env.local**
Valores reales PRIVADOS (NO versionar en git)

```bash
# .env.local - PRIVADA (NO VERSIONAR)
NEXT_PUBLIC_NASA_API_KEY=hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

### **.npmrc**
Configuración de npm

```
# .npmrc - Configuración para descargar paquetes
legacy-peer-deps=true
shamefully-hoist=true
```

**¿Para qué?**
- `legacy-peer-deps=true` - Permite instalar paquetes con dependencias antiguas
- `shamefully-hoist=true` - Instala dependencias en modo flat

---

### **.gitignore**
Qué archivos NO versionar en git

```
node_modules/
.env.local
.env.development.local
.next/
.bun/
```

---

### **package.json**
Dependencias y scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

---

## 📊 EJEMPLO: Flujo de una característica

### **Crear nueva característica: "Búsqueda de Rovers"**

```
1. Crear carpeta:
   features/rovers/

2. Crear estructura:
   features/rovers/
   ├── components/
   │   ├── RoverSelector.tsx    # Componente para seleccionar rover
   │   ├── RoverPhotos.tsx      # Mostrar fotos del rover
   │   └── index.ts
   ├── hooks/
   │   ├── useRoverSearch.ts    # Hook para búsqueda
   │   └── index.ts
   ├── services/
   │   ├── rover.service.ts     # Llamadas API
   │   └── index.ts
   ├── types/
   │   ├── rover.types.ts       # Interfaces de tipos
   │   └── index.ts
   └── index.ts                 # Exporta todo

3. Usar en página:
   app/rovers/page.tsx
   
   import { RoverPhotos } from "@/features/rovers";
   
   export default function RoversPage() {
     return <RoverPhotos />;
   }
```

---

## 🚀 VENTAJAS DE ESTA ESTRUCTURA

✅ **Escalabilidad** - Fácil agregar nuevas features  
✅ **Organización** - Todo organizado por propósito  
✅ **Reusabilidad** - Componentes y hooks reutilizables  
✅ **Mantenibilidad** - Fácil encontrar y modificar código  
✅ **Profesional** - Estructura estándar en proyectos grandes  

---

## 📋 RESUMEN RÁPIDO

| Carpeta | Contiene | Ejemplo |
|---------|----------|---------|
| `app/` | Rutas y páginas | `page.tsx`, `layout.tsx` |
| `components/` | Componentes genéricos | `Navbar.tsx`, `Card.tsx` |
| `hooks/` | Custom Hooks | `useAuth.ts`, `useFetch.ts` |
| `lib/` | Utilidades y stores | `auth-store.ts`, `utils.ts` |
| `features/` | Módulos completos | `gallery/`, `auth/` |
| `services/` | Llamadas a APIs | `nasa.service.ts` |
| `stores/` | Estado global | `favorites.store.ts` |
| `types/` | Definiciones TypeScript | `user.types.ts` |
| `public/` | Archivos estáticos | `logo.png`, `favicon.ico` |

---

## 🔗 REFERENCIAS

- [Next.js App Router](https://nextjs.org/docs/app)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

¡Tu proyecto está bien estructurado y listo para crecer! 🚀
