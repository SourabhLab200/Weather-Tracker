"use client";

import { useGeolocation } from "@/hooks/useGeolocation";
import { useWeatherStore } from "@/store/useWeatherStore";
import { useDebounce } from "@/hooks/useDebounce";
import { Search, MapPin, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export function SearchBar() {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  
  const debouncedQuery = useDebounce(query, 300);
  const { getLocation, loading: geoLoading, lat, lon } = useGeolocation();
  const setLocation = useWeatherStore((state) => state.setLocation);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Mount effect to avoid hydration mismatch from browser extensions injecting SVG attributes
  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync Geolocation to the global store automatically once fetched
  useEffect(() => {
    if (lat !== null && lon !== null) {
      fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`)
        .then(res => res.json())
        .then(data => {
            const city = data.address.city || data.address.town || data.address.village || "Current Location";
            setLocation({ name: city, latitude: lat, longitude: lon });
        })
        .catch(() => {
            setLocation({ name: "Current Location", latitude: lat, longitude: lon });
        });
    }
  }, [lat, lon, setLocation]);

  // Autocomplete fetch logic
  useEffect(() => {
    if (debouncedQuery.trim().length >= 2) {
      setIsSearching(true);
      fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(debouncedQuery)}&count=5`)
        .then(res => res.json())
        .then(data => {
           setResults(data.results || []);
           setShowDropdown(true);
        })
        .finally(() => setIsSearching(false));
    } else {
      setResults([]);
      setShowDropdown(false);
    }
  }, [debouncedQuery]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city: any) => {
    setLocation({ name: city.name, latitude: city.latitude, longitude: city.longitude });
    setQuery("");
    setShowDropdown(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) handleSelect(results[0]);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md z-50">
      <form onSubmit={handleSearch} className="relative flex items-center group">
        <span className="absolute inset-y-0 left-4 flex items-center text-on-surface-variant transition-colors group-focus-within:text-surface-tint">
          {mounted ? (
            isSearching ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />
          ) : (
            <div className="w-[18px] h-[18px]"></div>
          )}
        </span>
        <input
          type="text"
          placeholder="Search for a city..."
          value={query}
          onChange={(e) => {
             setQuery(e.target.value);
             setShowDropdown(true);
          }}
          className="w-full bg-[color-mix(in_srgb,var(--color-surface-container-highest)_40%,transparent)] border border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)] rounded-full py-3.5 pl-12 pr-12 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-surface-tint focus:ring-1 focus:ring-[color-mix(in_srgb,var(--color-surface-tint)_20%,transparent)] shadow-sm backdrop-blur-xl transition-all"
        />
        <button
          type="button"
          onClick={getLocation}
          disabled={geoLoading}
          className="absolute inset-y-0 right-2 flex items-center justify-center w-10 text-on-surface-variant hover:text-surface-tint transition-colors disabled:opacity-50"
          title="Use my location"
        >
          {mounted ? (
            <MapPin size={18} className={geoLoading ? "animate-pulse text-surface-tint" : ""} />
          ) : (
            <div className="w-[18px] h-[18px]"></div>
          )}
        </button>
      </form>

      {/* Autocomplete Dropdown */}
      {showDropdown && debouncedQuery.trim().length >= 2 && (
        <div className="absolute top-full mt-2 w-full glass-panel rounded-xl py-2 flex flex-col overflow-hidden shadow-2xl">
          {results.length > 0 ? (
            results.map((city: any) => (
              <button
                key={city.id}
                type="button"
                onClick={() => handleSelect(city)}
                className="w-full text-left px-5 py-3 hover:bg-[color-mix(in_srgb,var(--color-surface-tint)_10%,transparent)] transition-colors flex flex-col focus:outline-none focus:bg-[color-mix(in_srgb,var(--color-surface-tint)_10%,transparent)]"
              >
                <span className="text-on-surface font-medium text-sm">{city.name}</span>
                <span className="text-on-surface-variant text-xs mt-0.5 font-light">
                  {city.admin1 ? `${city.admin1}, ` : ""}{city.country}
                </span>
              </button>
            ))
          ) : !isSearching ? (
            <div className="px-5 py-4 text-sm text-on-surface-variant font-light flex items-center gap-2">
               <span>No results found for &quot;{debouncedQuery}&quot;</span>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
