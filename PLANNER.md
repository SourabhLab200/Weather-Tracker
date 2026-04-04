# WeatherApp Execution Plan

## 1. Project Overview & Stitch Design Context

Based on the parsed Stitch design assets and tokens (Glassmorphic dark-mode palette, premium typography, dynamic atmospheric effects), this technical execution plan details the architecture and roadmap for building the **WeatherApp** using **Next.js (App Router)** and **Tailwind CSS**.

### Design System Mapping (Stitch to Tailwind)

- **Colors:** Deep midnight blues (`#0a0f1d`), translucent glacier whites (`rgba(255, 255, 255, 0.05)`), dynamic atmospheric gradients (e.g., sunrise orange-pink `#ff7b54` to `#ffb26b`).
- **Typography:** `Inter` for functional data readouts, `Outfit` or a sleek sans-serif for hero metrics.
- **Effects:** Premium glassmorphism (backdrop blurs, subtle 1px semi-transparent borders, inner shadows for depth).

---

## 2. Component Hierarchy

The UI is divided into semantic, reusable components mapping to the Stitch layers:

- **`WeatherLayout` (Root container)**: Manages dynamic background transitions based on weather state.
- **`Header & SearchBar` (Top Layer)**:
  - `LocateMeBtn`: Uses Geolocation API.
  - `CitySearchInput`: Autocomplete dropdown powered by Open-Meteo Geocoding.
  - `UnitToggle`: C/F switch.
- **`CurrentWeather` (Hero Section)**:
  - `MainTemp`: Huge, dynamic typography.
  - `WeatherIcon`: 3D/animated icon representing current state.
  - `MetricsGrid`: Wind, humidity, UV index in glass cards.
- **`ForecastList` (7-Day Forecast)**:
  - `ForecastCard`: Horizontal scrollable or vertical list of upcoming days.
- **`HistoryChart` (Historical Data)**:
  - `TemperatureChart`: Interactive area chart for past dates using Recharts or an SVG-based library.

---

## 3. State Management Strategy

We will use a combination of React Context and custom hooks alongside `localStorage` for persistence:

1. **`useWeatherStore` (Zustand or React Context)**:
   - `city`: Current selected location (lat, lon, name).
   - `unit`: 'celsius' or 'fahrenheit'. Persisted to `localStorage`.
   - `dateRange`: For historical fetching.
2. **`useGeolocation` hook**:
   - Requests browser location permissions.
   - Triggers reverse geocoding to resolve coordinates to a readable city name.

---

## 4. API Integration Strategy

All API calls will utilize the App Router's robust fetching capabilities and Server/Client separation.

- **Geocoding:** User searches to `https://geocoding-api.open-meteo.com/v1/search`.
- **Weather Data:** Combined endpoint calls to `https://api.open-meteo.com/v1/forecast` and `https://archive-api.open-meteo.com/v1/archive` (for historical charts).
- **Data Fetching Pattern:** We will use **TanStack Query (React Query)** on the client side to handle caching, background refetching, and smooth stale-while-revalidate UX, eliminating layout thrashing.

---

## 5. Logic for "Free" Enhancements

- **Dynamic Backgrounds:**
  - A utility function `getTimeAndWeatherType()` calculates if it's day/night and the weather condition (clear, rain, snow).
  - CSS variables for gradients or React Three Fiber components will smoothly interpolate based on these classes.
- **Clothing Suggestions (`ClothingAdvisor` component):**
  - A business logic function maps current temperature and conditions to apparel.
  - _Example:_ Temp < 10°C & Rain -> "Heavy Coat & Umbrella"; Temp > 25°C & Clear -> "T-Shirt & Sunglasses".
- **Client-Side Document Generation (PDF Export):**
  - The "Export Analysis PDF" feature captures the dashboard's high-fidelity glassmorphic containers into a 2x scale PNG using `html-to-image`, then embeds it into an A4 PDF archive with a localized timestamp and data integrity signature (Data Source: Open-Meteo).
  - **Technical Note (CSS Compatibility):** Switched from `html2canvas` to `html-to-image` to natively support modern CSS color spaces (LAB, OKLCH) and complex gradients. The export engine utilizes a `.exporting-pdf` class toggle on the body to force `color-interpolation-filters: sRGB` and disable backdrop blurs, ensuring maximum stability across high-gamut displays.
  - **Technical Note (Layout & Clipping):** To ensure full-length document generation without clipping (especially at the bottom of the dashboard), the export logic uses `scrollHeight` for dynamic height calculation. This is paired with an `orientation: 'p'` PDF format and proportional width scaling to maintain a premium "framed" look with `p-16` internal padding.

---

## 6. Testing & Performance Plan (Stability & Optimization)

- **Layout Stability:** All glass panels will have explicit `min-height` and `min-width` via Tailwind (`min-h-[120px]`).
- **Hydration Guards**: Client-side `hasMounted` pattern implemented for UI stability to prevent SSR hydration mismatches caused by browser extensions modifying SVGs (like Lucide icons). Additionally, `suppressHydrationWarning` is safely applied to the root `<html>` tag to prevent errors from unavoidable extension attribute injections (like Dark Reader).
- **Skeleton Loading:** Implement `react-loading-skeleton` or Tailwind `animate-pulse` blocks. We will use Next.js `loading.tsx` and React `Suspense` boundaries for progressive rendering.
- **Hook Execution Order**: To prevent React rendering errors, all state and effect hooks are positioned at the top-level of the component, strictly before any conditional logic or early returns. This ensures a stable hook signature across every render cycle, even when sensors are offline or fetching data.
- **Responsive Breakpoints:**
  - Mobile (default): Stacked layout.
  - Tablet (`md:`): Grid with 2 columns.
  - Desktop (`lg:`/`xl:`): 3-column dashboard layout mimicking a high-end command center.

---

## 7. Task-by-Task Implementation Checklist

- [x] **Phase 1: Setup & Architecture**
  - [x] Initialize Next.js App Router project with Tailwind CSS.
  - [x] Configure `tailwind.config.ts` with Stitch design tokens (colors, fonts, glass plugins).
  - [x] Set up TanStack Query provider.
- [/] **Phase 2: Core Components & Layout**
  - [ ] Build global `WeatherLayout` with dynamic background logic.
  - [x] Implement `Header`, `SearchBar` (with Autocomplete), and `UnitToggle`.
  - [ ] Build glassmorphic UI shells (Cards, Grids) without data.
- [ ] **Phase 3: State & API Integration**
  - [ ] Implement `useWeatherStore` and sync `unit` preference with `localStorage`.
  - [ ] Build `useGeolocation` hook and integrate.
  - [ ] Connect Open-Meteo API handlers (Current, 7-Day, Historical).
- [x] **Phase 4: Visual Polish & 3D Integration**
  - [x] Integrate Framer Motion for staggered card loads and transition sizing.
  - [x] **Immersive 3D Background Strategy**: Shifted from discrete 3D icons to a full-container background for the Current Weather hero. Integrated absolute positioning, z-index layering (text at z-10, 3D at z-0), and soft alpha-mask shaders to seamlessly blend R3F models with the glassmorphic shell.
- [ ] **Phase 5: Feature Parity & Dashboard Refinement**
  - [x] Minimalist Full-Width Dashboard Refactor (Sidebar Deprecated).
  - [x] Header-Integrated Navigation (Dashboard, History, Favorites).
  - [x] Build 24-Hour Atmospheric Flow horizontal scroll.
  - [x] Refactor Metrics into 2x2 grid for high-density telemetry.
  - [x] **Vibrant Data Visualization Strategy**: Overhauled the dark UI into a futuristic Neon-Glassmorphism theme. Implemented constant glass blur (backdrop-blur-12px) and specific atmospheric neon pulses (.neon-sunny, .neon-rainy, .neon-storm) that adapt to live weather states, creating a high-end "Ethereal" aesthetic.
  - [ ] Develop Historical Data Widget with Archive API integration.
  - [ ] Create Footer Favorites (Tracked Coordinates) with localStorage.
  - **Client Component Strategy**: All interactive components using Framer Motion or Three.js are explicitly marked with `'use client';` for full SSR compatibility.
- [ ] **Phase 6: Polish & Performance Optimization**
  - [ ] Refine micro-animations and interactions.
  - [ ] Perform Lighthouse audit and finalize responsive tweaks.
