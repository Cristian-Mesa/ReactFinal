# Space Explorer - NASA APOD & Solar System 3D

## Overview

Space Explorer is a full-stack web application that provides an immersive cosmic experience through NASA's Astronomy Picture of the Day (APOD) API, an interactive 3D solar system visualization, and user-managed space datasets. Built with a modern tech stack, the application features a space-themed UI inspired by NASA.gov and premium astronomy applications, complete with glass-morphic design elements and smooth animations.

The application allows authenticated users to browse daily astronomy images, save favorites to their personal collection, explore an interactive 3D solar system with detailed planetary information, and contribute to a collaborative database of space-related datasets.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching

**UI Component System**
- Shadcn UI (New York style) as the foundational component library
- Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theme system based on HSL color variables for dark mode space theme

**3D Visualization**
- React Three Fiber (@react-three/fiber) for declarative Three.js components
- Drei (@react-three/drei) for helpful Three.js abstractions (OrbitControls, Stars, Text, Html)
- Custom planet components with orbital mechanics and interactive information panels

**Design System**
- Typography: Inter (body), Space Grotesk (display), JetBrains Mono (technical data)
- Color palette: Deep space blues, cosmic violets, nebula purples with glass-morphic overlays
- Custom animations: Starfield background, orbital animations, glow effects
- Responsive grid layouts (1-2-3 column responsive breakpoints)

### Backend Architecture

**Server Framework**
- Express.js with TypeScript running on Node.js
- HTTP server creation with `http.createServer()` for WebSocket support capability
- Custom middleware for request logging with timestamps and duration tracking
- JSON body parsing with raw body capture for webhook support

**API Design**
- RESTful API structure with route namespacing (`/api/*`)
- Route handlers organized in `server/routes.ts`
- Authentication middleware (`isAuthenticated`) protecting user-specific endpoints
- NASA API proxy endpoints to handle API key securely server-side

**Session Management**
- Express-session with PostgreSQL session store (connect-pg-simple)
- Session TTL: 1 week (604,800,000 ms)
- Secure, HTTP-only cookies
- Custom session secret from environment variables

**Development vs Production**
- Development: Vite middleware integration for HMR
- Production: Static file serving from `dist/public`
- Build process bundles server code with esbuild, selectively bundling dependencies

### Authentication System

**Replit Auth Integration**
- OpenID Connect (OIDC) authentication flow
- Passport.js strategy for OIDC integration
- User profile synchronization (email, first name, last name, profile image)
- Token management (access tokens, refresh tokens, expiration tracking)
- Automatic user creation/update on successful authentication

**User Model**
- UUID-based user IDs (PostgreSQL `gen_random_uuid()`)
- User metadata: email, firstName, lastName, profileImageUrl
- Timestamp tracking: createdAt, updatedAt
- Cascade deletion for user-related data (favorites)

### Data Storage

**Database**
- Neon PostgreSQL (serverless) via `@neondatabase/serverless`
- WebSocket connection support using `ws` library
- Drizzle ORM for type-safe database queries
- Database schema defined in `shared/schema.ts` for shared types between client/server

**Schema Design**

1. **Sessions Table** - Express session persistence
   - Primary key: `sid` (session ID)
   - JSONB session data storage
   - Expiration timestamp with index for cleanup

2. **Users Table** - Authentication and profile data
   - UUID primary key
   - Email unique constraint
   - Profile information fields
   - Timestamps for record tracking

3. **Favorites Table** - User-saved APOD images
   - Serial primary key
   - Foreign key to users (cascade delete)
   - APOD metadata: date, title, explanation, URLs, media type, copyright
   - Composite unique constraint on userId + apodDate (prevent duplicate favorites)
   - Created timestamp

4. **Datasets Table** - User-contributed space data
   - Serial primary key
   - Dataset type enumeration (exoplanet, mission, celestial_body, other)
   - Rich metadata: name, description, source, imageUrl
   - JSONB data field for flexible schema
   - Created timestamp

**Data Access Layer**
- Storage interface (`IStorage`) defining all database operations
- `DatabaseStorage` class implementing the interface with Drizzle queries
- Separation of concerns: routes call storage methods, storage handles DB logic

### External Dependencies

**NASA APIs**
- APOD API (`https://api.nasa.gov/planetary/apod`)
- API key stored in environment variable `NASA_API_KEY`
- Server-side proxying to protect API credentials
- Support for date-based queries and recent image fetching

**Third-Party Services**
- Neon Database (PostgreSQL hosting)
- Replit OIDC Provider for authentication
- Google Fonts CDN (Inter, Space Grotesk, JetBrains Mono)

**Key NPM Dependencies**

*Frontend:*
- `@tanstack/react-query` - Server state management
- `@react-three/fiber`, `@react-three/drei` - 3D rendering
- `react-hook-form`, `@hookform/resolvers`, `zod` - Form handling and validation
- `wouter` - Lightweight routing
- `date-fns` - Date manipulation
- `class-variance-authority`, `clsx`, `tailwind-merge` - Styling utilities
- Radix UI suite - Accessible component primitives

*Backend:*
- `express` - Web server framework
- `drizzle-orm`, `drizzle-kit` - ORM and migrations
- `@neondatabase/serverless` - Database driver
- `passport`, `passport-local`, `openid-client` - Authentication
- `express-session`, `connect-pg-simple` - Session management
- `memoizee` - Function result caching

*Development:*
- `vite`, `@vitejs/plugin-react` - Build tooling
- `typescript`, `tsx` - TypeScript execution
- `esbuild` - Server bundling
- `tailwindcss`, `autoprefixer`, `postcss` - CSS processing

**Environment Variables**
- `DATABASE_URL` - PostgreSQL connection string
- `NASA_API_KEY` - NASA API authentication
- `SESSION_SECRET` - Express session encryption
- `ISSUER_URL` - OIDC provider URL
- `REPL_ID` - Replit environment identifier
- `NODE_ENV` - Environment mode (development/production)