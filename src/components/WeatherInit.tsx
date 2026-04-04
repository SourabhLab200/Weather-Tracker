"use client";

import { useEffect, useRef } from "react";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useWeatherStore } from "@/store/useWeatherStore";

export function WeatherInit() {
  const { getLocation, lat, lon } = useGeolocation();
  const setLocation = useWeatherStore((state) => state.setLocation);
  const locationState = useWeatherStore((state) => state.location);
  const fetched = useRef(false);

  useEffect(() => {
    // Only fetch on initial mount and if no location is set
    if (!fetched.current && !locationState) {
        getLocation();
        fetched.current = true;
    }
  }, [getLocation, locationState]);

  useEffect(() => {
    if (lat !== null && lon !== null && !locationState) {
      setLocation({ name: "Locating area...", latitude: lat, longitude: lon });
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
  }, [lat, lon, setLocation, locationState]);

  return null;
}
