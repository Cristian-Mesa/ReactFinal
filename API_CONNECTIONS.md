# 🔗 Mapa de Conexiones y Llamadas API NASA

## 📡 Todas las Llamadas a la API NASA

### **LLAMADA API #1: APOD (Astronomy Picture of the Day)**

**¿Dónde se llama?**
```
Archivo: src/app/page.tsx
Línea: 54
Función: fetchToday()
```

**Código exacto:**
```tsx
const fetchToday = async () => {
  try {
    setLoading(true);
    const data = await getAPODService(); // ← LLAMADA AQUÍ
    setApod(data);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    setLoading(false);
  }
};
```

**¿Cuándo se ejecuta?**
```tsx
useEffect(() => {
  fetchToday();  // ← Se ejecuta cuando la página carga
  const interval = setInterval(() => {
    setRandomFact(SPACE_FACTS[Math.floor(Math.random() * SPACE_FACTS.length)]);
  }, 10000);
  return () => clearInterval(interval);
}, []); // Empty dependency = ejecuta solo una vez al montar
```

**Ruta de la API:**
```
Servicio: getAPODService()
Ubicación: src/services/nasa.service.ts:5
Endpoint: GET https://api.nasa.gov/planetary/apod
Parámetros: ?api_key=hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI
Respuesta: { title, url, explanation, media_type, copyright, date, hdurl }
```

**¿Qué pasa con la respuesta?**
```tsx
const [apod, setApod] = useState<any>(null);  // Almacena la respuesta
// ...
return (
  <div className="relative h-96 rounded-xl overflow-hidden">
    <img src={apod.url} alt={apod.title} />  // ← Se renderiza aquí
  </div>
);
```

**¿Dónde se usa?**
- ✅ HOME page (`/`)
- ✅ Se muestra en banner principal
- ✅ Puede agregarse a favoritos con ❤️
- ✅ Se recarga automáticamente cada día

---

### **LLAMADA API #2: Image Search**

**¿Dónde se llama?**
```
Archivo: src/app/(content)/gallery/page.tsx
Línea: 25
Función: fetchImages(query)
```

**Código exacto:**
```tsx
const fetchImages = async (query: string) => {
  try {
    setLoading(true);
    const res = await searchImagesService(query); // ← LLAMADA AQUÍ
    setImages(res.collection?.items || []);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    setLoading(false);
  }
};
```

**¿Cuándo se ejecuta?**
```tsx
// Se ejecuta en 2 momentos:

// 1. Cuando la página carga (búsqueda inicial)
useEffect(() => {
  fetchImages(searchQuery); // ← Busca "nebula" por defecto
}, []);

// 2. Cuando el usuario hace búsqueda manual
const handleSearch = (e: React.FormEvent) => {
  e.preventDefault();
  if (inputValue.trim()) {
    setSearchQuery(inputValue);
    fetchImages(inputValue); // ← LLAMADA AQUÍ también
  }
};
```

**Ruta de la API:**
```
Servicio: searchImagesService(query, page)
Ubicación: src/services/nasa.service.ts:17
Endpoint: GET https://images-api.nasa.gov/search
Parámetros: ?q={query}&media_type=image&page={page}
Ejemplo: https://images-api.nasa.gov/search?q=nebula&media_type=image&page=1
Respuesta: { 
  collection: { 
    items: [
      { 
        data: [{ title, description, date_created, keywords, nasa_id }],
        links: [{ href: "imagen_url.jpg" }]
      }
    ]
  }
}
```

**¿Qué pasa con la respuesta?**
```tsx
const [images, setImages] = useState<NasaImageItem[]>([]);

// Se renderiza en grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {images.map((item, i) => (
    <div key={item.data[0].nasa_id + i}>
      <img src={item.links?.[0]?.href} /> {/* ← Imagen se renderiza */}
      <button onClick={(e) => toggleFav(e, item)}>
        <Heart /> {/* ← Se puede agregar a favoritos */}
      </button>
    </div>
  ))}
</div>
```

**¿Dónde se usa?**
- ✅ GALLERY page (`/gallery`)
- ✅ Búsqueda inicial: "nebula"
- ✅ Búsqueda manual: lo que escriba el usuario
- ✅ Cada imagen puede agregarse a favoritos
- ✅ Pagination soportada (page parameter)

---

## 📊 Tabla de Conexiones Entre Archivos

### **Flujo 1: Autenticación**

```
/login (página)
  ↓
src/app/(auth)/login/page.tsx
  ├─ importa → LoginForm
  └─ importa → SpaceBackground
       ↓
src/features/auth/LoginForm.tsx
  ├─ importa → useAuthStore
  └─ Acción: onClick → useAuthStore.login()
       ↓
src/stores/auth-store.ts
  ├─ Guarda: { user, isAuthenticated, isLoading }
  └─ localStorage.setItem('cosmic-auth', data)
       ↓
localStorage
  └─ Persistencia: 'cosmic-auth' key
```

**Verificación:**
- ✅ Abre browser DevTools → Application → localStorage
- ✅ Busca key `cosmic-auth`
- ✅ Si logueado, verás: `{"user": {"id": "...", "username": "..."}, ...}`

---

### **Flujo 2: Home + APOD**

```
/ (home page)
  ↓
src/app/page.tsx
  ├─ importa → useAuthStore
  ├─ importa → useFavorites
  ├─ importa → getAPODService
  ├─ importa → AppLayout
  └─ importa → SpaceBackground
       ↓
Línea 43-49 (useEffect)
  └─ Llama: fetchToday()
       ↓
Línea 54 (fetchToday)
  └─ Llama: getAPODService()
       ↓
src/services/nasa.service.ts:5
  └─ fetch("https://api.nasa.gov/planetary/apod?api_key=...")
       ↓
NASA API (🚀 LLAMADA #1)
       ↓
Respuesta JSON { title, url, explanation, ... }
       ↓
setApod(data) → renderiza <img src={apod.url} />
       ↓
Usuario ve imagen + puede dar click a ❤️
  └─ onClick → toggleFavorite(apod)
       ↓
useFavorites.addFavorite()
  └─ Zustand store → localStorage 'cosmic-favorites'
```

**Verificación de conexión:**
```javascript
// En browser console
console.log('Auth:', JSON.parse(localStorage.getItem('cosmic-auth')));
console.log('Favorites:', JSON.parse(localStorage.getItem('cosmic-favorites')));
```

---

### **Flujo 3: Gallery + Image Search**

```
/gallery (page)
  ↓
src/app/(content)/gallery/page.tsx
  ├─ importa → AppLayout
  ├─ importa → useFavorites
  └─ importa → searchImagesService
       ↓
Línea 18-20 (useEffect)
  └─ Llama: fetchImages("nebula")
       ↓
Línea 22-31 (fetchImages)
  └─ Llama: searchImagesService(query)
       ↓
src/services/nasa.service.ts:17
  └─ fetch("https://images-api.nasa.gov/search?q=nebula&media_type=image&page=1")
       ↓
NASA API (🚀 LLAMADA #2)
       ↓
Respuesta JSON { collection: { items: [...] } }
       ↓
setImages(res.collection.items) → renderiza grid
       ↓
Usuario ve imágenes + puede buscar
  ├─ onChange input → setInputValue()
  └─ onClick botón → handleSearch()
       ↓
Llama: fetchImages(inputValue) → 🚀 NASA API #2 otra vez
       ↓
Usuario puede agregar a favoritos
  └─ onClick ❤️ → toggleFav(item)
       ↓
useFavorites.addFavorite()
  └─ Zustand store → localStorage 'cosmic-favorites'
```

---

### **Flujo 4: Favoritos (sin API)**

```
/favorites (page)
  ↓
src/app/(content)/favorites/page.tsx
  ├─ importa → useAuthStore (verificar login)
  └─ importa → useFavorites
       ↓
Línea: useFavorites().favorites
  └─ Lee desde: localStorage 'cosmic-favorites'
       ↓
renderiza <div>{favorites.map(...)}</div>
       ↓
Usuario puede quitar favoritos
  └─ onClick X → removeFavorite(id)
       ↓
Zustand store → localStorage actualizado
```

---

## 🎯 Checklist de Conexiones Verificadas

- ✅ **Login Form → Auth Store** 
  - Archivo: `LoginForm.tsx` → importa `useAuthStore` → llama `login()`
  
- ✅ **Auth Store → localStorage**
  - Archivo: `auth-store.ts` → usa `persist()` middleware → key: `cosmic-auth`

- ✅ **Home → NASA API #1**
  - Archivo: `page.tsx` → llama `getAPODService()` → endpoint: `/planetary/apod`

- ✅ **Gallery → NASA API #2**
  - Archivo: `gallery/page.tsx` → llama `searchImagesService()` → endpoint: `/search`

- ✅ **Favoritos → Zustand Store**
  - Archivo: `favorites-store.ts` → importado por `useFavorites` hook

- ✅ **Favoritos → localStorage**
  - Archivo: `favorites-store.ts` → usa `persist()` middleware → key: `cosmic-favorites`

- ✅ **AppLayout → Auth Store**
  - Archivo: `app-layout.tsx` → usa `useAuthStore().user` para mostrar nombre

- ✅ **Todas las páginas → AppLayout**
  - Archivos: `gallery`, `solar-system`, `profile`, `favorites`, `home` → importan y usan `AppLayout`

---

## 🔍 Cómo Verificar que Todo Está Conectado

### **1. Verificar Auth Store**
```javascript
// En browser console
localStorage.getItem('cosmic-auth')
// Debería devolver: {"user":{"id":"...","username":"..."},...}
```

### **2. Verificar Favorites Store**
```javascript
localStorage.getItem('cosmic-favorites')
// Debería devolver: {"favorites":[{"id":"...","title":"..."},...]}
```

### **3. Verificar API Calls (Network tab)**
```
1. Abre: Developer Tools → Network
2. Carga home page (/)
3. Deberías ver: GET request a api.nasa.gov/planetary/apod ✅
4. Carga gallery (/gallery)
5. Deberías ver: GET request a images-api.nasa.gov/search ✅
```

### **4. Verificar Componentes en el Árbol**
```
Open: DevTools → React DevTools extension
- AppLayout
  - Sidebar (navItems)
  - Main content (children)
    - Home / Gallery / SolarSystem / etc
```

---

## 📝 Resumen de Llamadas a API

| # | Función | Endpoint | Se llama desde | Línea | Frecuencia |
|---|---------|----------|---|---|---|
| 1️⃣ | `getAPODService()` | `https://api.nasa.gov/planetary/apod` | `src/app/page.tsx` | 54 | Una vez al cargar home |
| 2️⃣ | `searchImagesService()` | `https://images-api.nasa.gov/search` | `src/app/(content)/gallery/page.tsx` | 25 | Al cargar gallery + cada búsqueda |

---

## ✨ Extras: Mejoras Opcionales

Si quieres agregar más llamadas a API sin romper nada:

1. **Agregar endpoint para Weather de Marte**
   ```tsx
   // En nasa.service.ts
   export const getMarsWeatherService = async () => {
     return fetch(`${BASE_URL}/insight_api/...`).then(r => r.json());
   };
   
   // En nueva página src/app/(content)/mars-weather/page.tsx
   const data = await getMarsWeatherService();
   ```

2. **Agregar endpoint para Rover Photos**
   ```tsx
   export const getRoverPhotosService = async (rover: string, sol: number) => {
     return fetch(`${BASE_URL}/mars-photos/api/v1/rovers/${rover}/photos?sol=${sol}&api_key=${API_KEY}`);
   };
   ```

3. **Agregar endpoint para Near Earth Objects**
   ```tsx
   export const getNEOService = async (date: string) => {
     return fetch(`${BASE_URL}/neo/rest/v1/feed?start_date=${date}&api_key=${API_KEY}`);
   };
   ```

Cada uno seguiría el patrón:
- Service en `src/services/nasa.service.ts`
- Llamada en página específica
- Resultado en estado local o Zustand
- Renderizado en JSX

---

**Última verificación:** ✅ 2024-12-01
**Estado:** Todo conectado correctamente
**Próximo paso:** Descargar y usar localmente en VS Code
