# Phase 1: Setup & Architecture

- [/] Initialize Next.js App Router project with Tailwind CSS.
  - [x] Run create-next-app
  - [x] Clean up default globals.css and page.tsx
- [x] Configure `tailwind.config.ts` with Stitch design tokens.
  - [x] Map colors and fonts (Manrope, Inter) from Stitch JSON
  - [x] Configure Tailwind for glassmorphism
- [x] Set up TanStack Query provider.
  - [x] Install @tanstack/react-query
  - [x] Create QueryClientProvider wrapper

# Phase 2: Core Components & State
- [x] Build Search Bar & Geolocation Logic
  - [x] Create `useGeolocation` hook
  - [x] Create `Header.tsx` & `SearchBar.tsx`
  - [x] Integrate Lucide icons

# Phase 3: Logic & Integration
- [x] Zustand State & TanStack Query
  - [x] Implement `useWeatherStore` (global city & unit state)
  - [x] Develop `useWeather` hook (Current + 7-Day from Open-Meteo)
  - [x] Integrate geocoding API in `SearchBar`
- [x] UI Refinement & Data Binding
  - [x] Build `WeatherCard` and `ForecastList` with Stitch design tokens
  - [x] Create Skeleton Loaders (animate-pulse)
  - [x] Initial load via `useGeolocation` -> open-meteo API
- [x] End-to-End Connectivity Check
  - [x] Verify state updates and API fetches correctly

## Search Autocomplete Fix (Phase 2.5)
- [x] Implement Search Autocomplete UI
  - [x] Create `useDebounce` hook
  - [x] Fetch Geocoding data organically while typing
  - [x] Build Autocomplete Dropdown UI with Glassmorphism
- [x] Resolve Hydration Mismatch in Header/SearchBar
- [x] Fix Root Layout Hydration Error

# Phase 4: Visual Polish & 3D Integration
- [x] Motion System (Framer Motion)
  - [x] Install framer-motion
  - [x] Implement staggered animations for WeatherDisplay
  - [x] Add hover scale and glare effects on weather cards
- [x] 3D Weather Visualization (React Three Fiber)
  - [x] Install three @types/three @react-three/fiber
  - [x] Create dynamic 3D Weather Stage (`ThreeWeatherStage.tsx`)
  - [x] Render Sunny / Rainy states with 3D elements and Particle system
  - [x] Dynamic WMO 3D Mapping logic implemented
  - [x] Full Container 3D Background & Layering Fix
  - [x] Full Container 3D Background & Layering Fix
# Phase 5: Feature Parity & Dashboard Refinement
- [DEPRECATED] Sidebar Navigation & Dashboard Layout
- [x] Full-Width Minimalist Layout Refactor
- [x] 24-Hour Atmospheric Flow Component
- [x] Metric Card Grid (UV Index, Visibility, Humidity, Wind)
- [x] Smart Recommendations & Thermal Clothing Logic
- [x] Fix Server-Side Motion Error in Header
- [x] Neon-Glassmorphism Aesthetic Overhaul
- [x] Fix Hook Execution Order in WeatherDisplay
- [x] Implement PDF Export Logic
- [x] Replace html2canvas with html-to-image for Lab color support
- [x] Fix Button Clipping and Internal Spacing
- [ ] Historical Data Widget with Date Range Picker
- [ ] Tracked Coordinates (Favorites) via localStorage

# Phase 6: Polish & Performance Optimization
