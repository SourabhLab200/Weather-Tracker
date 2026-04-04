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

