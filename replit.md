# Cosmic Voyager

## Overview

**Cosmic Voyager** is a space-themed web application built with **Next.js 14** that allows users to explore NASA's astronomical imagery, view planetary information, and manage a personalized collection of favorite space discoveries. The application features a visually stunning cosmic interface with real-time data from NASA's public APIs.

### Core Features
- Browse NASA's Astronomy Picture of the Day (APOD)
- Search and explore NASA's image archive
- Interactive solar system explorer with 8 planets
- Favorites management system with local persistence
- Visual authentication system (no backend required)
- Responsive cosmic-themed UI with animated backgrounds

### Technology Stack
- **Frontend Framework**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS with custom space theme
- **State Management**: Zustand with persistence middleware
- **Data Fetching**: Native fetch API
- **Icons**: Lucide React
- **External APIs**: NASA API (APOD & Image Search)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Application Structure

The application follows Next.js 14's App Router convention with a modular architecture:

**Directory Organization:**
- `src/app/` - Route-based pages using Next.js App Router
- `src/components/` - Reusable React components (layout, UI primitives)
- `src/stores/` - Zustand state management stores
- `src/services/` - API service layer for NASA integrations
- `src/types/` - TypeScript type definitions
- `src/hooks/` - Custom React hooks for business logic

### Key Architectural Decisions

**1. Client-Side State Management**
- **Solution**: Zustand with persist middleware
- **Rationale**: Lightweight, TypeScript-friendly state management with built-in localStorage persistence
- **Implementation**: Two primary stores:
  - `auth-store.ts`: Visual authentication (no backend validation)
  - `favorites-store.ts`: User's saved space discoveries
- **Pros**: Simple API, automatic persistence, minimal boilerplate
- **Cons**: Client-side only (no server-side session management)

**2. Authentication Strategy**
- **Solution**: Visual/mock authentication without backend validation
- **Rationale**: Educational/demo application prioritizing frontend showcase over security
- **Implementation**: Username/password stored in Zustand with localStorage persistence
- **Note**: Login with any credentials creates a user session; admin role assigned if username === "admin"
- **Trade-off**: Not production-ready; suitable for demos and learning

**3. Data Layer Architecture**
- **Solution**: Service layer pattern with dedicated API services
- **Rationale**: Separation of concerns between UI components and data fetching logic
- **Implementation**: `src/services/nasa.service.ts` encapsulates all NASA API calls
- **Benefits**: Centralized error handling, easy to mock/test, clear data flow
- **Pattern**: Components → Hooks → Services → External APIs

**4. Styling Approach**
- **Solution**: Tailwind CSS with custom CSS variables for theming
- **Rationale**: Utility-first CSS with design system consistency
- **Implementation**: 
  - Global theme variables in `globals.css` (HSL color system)
  - Space-themed gradient backgrounds
  - Custom utilities for glows and animations
- **Customization**: Dark space theme as default with cyan/purple accents

**5. Component Architecture**
- **Pattern**: Composition over inheritance
- **Layout Components**: `AppLayout` provides consistent sidebar navigation
- **UI Components**: Reusable primitives (Button, SpaceBackground)
- **Page Components**: Route-specific implementations in `src/app/`
- **Separation**: Business logic in hooks, presentation in components

### Data Flow

**Favorites Management:**
```
User Action → Component Event → Zustand Store → LocalStorage Persistence
```

**NASA Data Fetching:**
```
Component Mount → Custom Hook → Service Layer → NASA API → Component State Update
```

### Route Structure

The application uses Next.js 14 App Router with the following routes:
- `/` - Main dashboard (APOD display, stats, missions)
- `/gallery` - NASA image search interface
- `/solar-system` - Interactive planet explorer
- `/profile` - User profile with favorites list
- `/favorites` - Dedicated favorites gallery
- `/login` - Authentication page
- `/register` - User registration page

**Protected Routes**: Most routes are accessible only after "login" (visual auth check via Zustand store)

### Performance Considerations

- **Client-Side Rendering**: All pages use `"use client"` directive for interactivity
- **No Server Components**: Current architecture is fully client-side
- **Image Loading**: NASA images loaded directly from CDN URLs
- **State Persistence**: Automatic localStorage sync prevents data loss on refresh

## External Dependencies

### NASA Public APIs

**1. Astronomy Picture of the Day (APOD)**
- **Endpoint**: `https://api.nasa.gov/planetary/apod`
- **Authentication**: API key required (`NEXT_PUBLIC_NASA_API_KEY`)
- **Usage**: Fetches daily astronomical image with metadata
- **Rate Limits**: 1000 requests/hour with API key
- **Data Format**: JSON with title, explanation, URL, date, copyright

**2. NASA Image and Video Library**
- **Endpoint**: `https://images-api.nasa.gov/search`
- **Authentication**: None required
- **Usage**: Search NASA's media archive by keywords
- **Parameters**: Query string, media type filter, pagination
- **Data Format**: JSON collection with nested items array

### Environment Variables

Required configuration:
```
NEXT_PUBLIC_NASA_API_KEY=<your_nasa_api_key>
```

**Default Key**: `hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI` (provided in codebase for demo purposes)

### Third-Party Libraries

**Core Dependencies:**
- `next@14.2.33` - React framework with App Router
- `react@18.3.1` - UI library
- `zustand@4.5.7` - State management
- `lucide-react@0.408.0` - Icon library
- `axios@1.13.2` - HTTP client (available but fetch preferred)

**Development Dependencies:**
- `typescript@5.9.3` - Type safety
- `tailwindcss@3.4.1` - Utility CSS framework
- `autoprefixer@10.4.16` - CSS vendor prefixing
- `postcss@8.4.32` - CSS processing

### No Database Layer

**Current Implementation**: All data persistence uses browser localStorage via Zustand persist middleware

**Considerations for Future Database Integration:**
- User authentication would require backend API
- Favorites could be stored server-side for cross-device sync
- Social features (comments, sharing) would need database
- The application architecture supports adding Drizzle ORM with minimal refactoring

### Deployment Platform

**Target Environment**: Replit (Next.js deployment mode)
- Automatic `npm run dev` via workflow
- Environment variables configured in Replit Secrets
- No build step required for development
- Production build via `npm run build` and `npm start`