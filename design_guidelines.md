# Space Explorer Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from NASA.gov, SpaceX, and premium astronomy applications to create an immersive, atmospheric space exploration experience.

## Core Design Principles
1. **Cosmic Immersion**: Every page feels like floating in space
2. **Information Clarity**: Scientific data must be readable against dark backgrounds
3. **Smooth Interactions**: Weightless, fluid animations mimicking zero gravity
4. **Visual Hierarchy**: Let NASA imagery and 3D content be the hero

## Typography
**Font Stack**:
- **Primary**: 'Inter' (Google Fonts) - Clean, modern sans-serif for UI and body text
- **Display**: 'Space Grotesk' (Google Fonts) - For headlines and page titles, matches space theme
- **Accent**: 'JetBrains Mono' - For technical data, coordinates, dates

**Hierarchy**:
- Page Titles: Space Grotesk, 3xl-5xl, font-bold
- Section Headers: Space Grotesk, 2xl-3xl, font-semibold
- Body Text: Inter, base-lg, font-normal, leading-relaxed
- Labels/Meta: Inter, sm-xs, font-medium, uppercase tracking-wide
- Technical Data: JetBrains Mono, sm, font-normal

## Layout System
**Spacing Units**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24 for consistency
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-24
- Card gaps: gap-6 to gap-8
- Element spacing: space-y-4 to space-y-6

**Container Strategy**:
- Max-width: max-w-7xl for main content
- Full-width for hero/immersive sections
- Grid layouts: 1-2-3 column responsive (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

## Color Philosophy (Implementation Later)
**Lunar Gradient Foundation**: Deep space blues (#0B1120 to #1a1f3a), cosmic violets (#2D1B69 to #4A148C), nebula purples, stellar whites. All pages feature subtle gradient overlays and glass-morphic UI elements.

## Component Library

### Navigation
**Fixed Header** (sticky top-0):
- Glass-morphic background with backdrop blur
- Logo/title on left (Space Grotesk font)
- Horizontal nav links (Home, Favorites, Solar System, Datasets)
- User avatar/profile button on right
- Subtle bottom border glow
- Height: h-16, items center-aligned

### Page Layouts

**Home Page (NASA APOD)**:
- Large hero section with today's NASA image (70vh minimum)
- Image overlay with title, description in bottom-left corner
- Favorite button (star icon) top-right with blurred background
- Below hero: Date selector to browse previous images
- Grid of recent APOD cards (3 columns desktop, masonry-style)
- Each card: image thumbnail, title, date, favorite button

**Favorites Page**:
- Grid layout showcasing saved NASA images (3-4 columns)
- Each card: thumbnail, title, date, remove button
- Empty state: Large illustration with "Start exploring and save your favorites"
- Filter/sort options at top (by date, recently added)

**Solar System 3D Page**:
- Full-screen canvas for React Three Fiber (min-h-screen)
- Overlay UI: planet info card (positioned absolute, glass-morphic)
- Instructions panel: "Click planets to explore, drag to orbit"
- Planet info modal: Name, size, distance, composition with close button
- Minimal UI to maximize 3D experience

**Datasets CRUD Page**:
- Two-column layout: data table left (60%), form right (40%)
- Table: Headers, rows with edit/delete actions, alternating row styling
- Form: Create/Edit with fields for name, type, description, date
- Action buttons: "Add New Dataset" prominent, Save/Cancel in forms
- Cards view option as alternative to table

**Profile Page**:
- Card-based layout with sections:
  - User info card: Avatar (generated), name, email, join date
  - Edit profile form: Name, email fields with save button
  - Stats section: Total favorites count, datasets created
  - Recent activity: Last favorited items preview

**Auth Pages (Login/Register)**:
- Centered card layout (max-w-md)
- Starfield background covers full viewport
- Form card with glass effect
- Logo/title at top
- Input fields with icons (email, password)
- Primary CTA button full-width
- Link to switch between login/register
- Social auth buttons if available

### Core UI Components

**Cards**:
- Glass-morphic effect with subtle border glow
- Rounded corners (rounded-xl)
- Padding: p-6
- Hover: subtle lift effect (transform scale)
- Shadow: Colored glow matching theme

**Buttons**:
- Primary: Gradient fill, rounded-lg, px-6 py-3
- Secondary: Bordered with glow, transparent fill
- Icon buttons: Circular, backdrop-blur
- All buttons: Smooth hover states (no additional spec needed for blur backgrounds)

**Form Inputs**:
- Dark background with subtle glow border
- Rounded corners (rounded-lg)
- Padding: px-4 py-3
- Focus state: Brighter border glow
- Labels: Above input, text-sm, font-medium

**Image Display**:
- NASA images: aspect-ratio controlled, rounded corners
- Loading state: Shimmer effect
- Overlay gradients for text readability
- Zoom on hover for thumbnails

**Modals/Overlays**:
- Backdrop: dark overlay with blur
- Content: Glass-morphic card, centered
- Close button: Top-right, circular with icon
- Max width: max-w-2xl

## Atmospheric Elements

**Starfield Background**:
- Animated particle system covering all pages
- Layered stars (small, medium, large) with varying opacity
- Subtle twinkling animation
- Parallax effect on scroll (very subtle)

**Glass Morphism**:
- All cards, navigation, modals use frosted glass effect
- Background blur + semi-transparent dark overlay
- Subtle border with gradient glow
- Creates depth without blocking starfield

**Glow Effects**:
- Buttons, borders, and interactive elements have soft color glows
- Hover states intensify glow
- Use sparingly for emphasis (CTAs, active states)

## Icons
**Heroicons** (via CDN) for all interface icons:
- Navigation: home, star, globe, database, user
- Actions: heart/star (favorite), edit, trash, plus, x
- UI: chevrons, search, menu, settings
- 24px for primary actions, 20px for secondary

## Images
**NASA APOD Images**: Central to the experience
- Hero section on homepage: Full-width, 70vh height, gradient overlay at bottom
- Card thumbnails: 16:9 aspect ratio, rounded corners
- Favorites grid: Square aspect (aspect-square) for uniform grid
- All images: object-cover for proper cropping

**Placeholder/Empty States**: 
- Illustration of telescope or astronaut for empty favorites
- Solar system diagram for datasets empty state
- Keep illustrations simple, line-art style matching theme

## Animation Guidelines
**Minimal, Purposeful Motion**:
- Page transitions: Fade in (200ms)
- Card hover: Subtle lift (transform translateY(-4px), 150ms)
- Button hover: Glow intensify (200ms)
- Starfield: Continuous slow drift
- 3D controls: Smooth damping on OrbitControls
- NO scroll-triggered animations, NO complex parallax

## Accessibility
- High contrast text on dark backgrounds (white/light gray text)
- Focus states clearly visible with glow outlines
- All interactive elements keyboard accessible
- Alt text for all NASA images
- ARIA labels for icon-only buttons

This design creates an immersive space exploration experience while maintaining excellent usability for authentication, data management, and content browsing.