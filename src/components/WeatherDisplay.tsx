"use client";

import { useWeatherStore } from "@/store/useWeatherStore";
import { useWeather } from "@/hooks/useWeather";
import { Cloud, Droplets, Wind, Sun, CloudRain } from "lucide-react";

// Simple weather code to icon mapper
function getWeatherIcon(code: number) {
  if (code === 0) return <Sun size={64} className="text-tertiary-container" />;
  if (code >= 1 && code <= 3) return <Cloud size={64} className="text-secondary" />;
  if (code >= 51 && code <= 67) return <CloudRain size={64} className="text-secondary-container" />;
  return <Cloud size={64} className="text-outline" />;
}

export function WeatherDisplay() {
  const { location } = useWeatherStore();
  const { data, isLoading, error } = useWeather();

  if (!location) {
    return (
      <div className="glass-panel w-full max-w-4xl min-h-[200px] rounded-[1.5rem] p-8 mt-12 flex items-center justify-center text-on-surface-variant">
        No location selected. Search or track location to initialize environmental sensors.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="glass-panel w-full max-w-4xl min-h-[200px] rounded-[1.5rem] p-8 mt-12 flex flex-col gap-6 animate-pulse">
        <div className="h-10 bg-[color-mix(in_srgb,var(--color-outline)_20%,transparent)] rounded w-1/3"></div>
        <div className="h-24 bg-[color-mix(in_srgb,var(--color-outline)_20%,transparent)] rounded w-1/4"></div>
        <div className="flex gap-4">
           <div className="h-16 bg-[color-mix(in_srgb,var(--color-outline)_20%,transparent)] rounded w-1/3"></div>
           <div className="h-16 bg-[color-mix(in_srgb,var(--color-outline)_20%,transparent)] rounded w-1/3"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-panel border-error text-error w-full max-w-4xl min-h-[200px] rounded-[1.5rem] p-8 mt-12 flex items-center justify-center">
        Error capturing atmospheric telemetry.
      </div>
    );
  }

  if (!data?.current) return null;

  const current = data.current;

  return (
    <div className="w-full max-w-4xl mt-12 flex flex-col gap-6">
      
      {/* Current Hero */}
      <div className="glass-panel w-full rounded-[1.5rem] p-8 flex flex-col md:flex-row items-center justify-between shadow-lg relative overflow-hidden">
        <div className="z-10 text-left">
          <h2 className="text-headline-md font-headline text-on-surface mb-2">{location.name}</h2>
          <div className="text-[5rem] leading-none font-display font-bold text-surface-tint tracking-tighter mb-4">
             {Math.round(current.temperature_2m)}°
          </div>
        </div>
        <div className="z-10 flex flex-col items-center">
           {getWeatherIcon(current.weather_code)}
           <p className="mt-4 text-on-surface-variant text-sm font-label uppercase tracking-widest">
             Calibrated
           </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card-high rounded-xl p-6 flex flex-col justify-center shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
           <div className="flex items-center text-outline mb-3">
             <Wind size={20} className="mr-2" />
             <span className="font-label text-sm uppercase tracking-wide">Wind Speed</span>
           </div>
           <p className="text-title-md font-body text-on-surface text-2xl">{current.wind_speed_10m} km/h</p>
        </div>
        <div className="glass-card-high rounded-xl p-6 flex flex-col justify-center shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
           <div className="flex items-center text-outline mb-3">
             <Droplets size={20} className="mr-2" />
             <span className="font-label text-sm uppercase tracking-wide">Humidity</span>
           </div>
           <p className="text-title-md font-body text-on-surface text-2xl">{current.relative_humidity_2m}%</p>
        </div>
      </div>

      {/* 7-Day Forecast */}
      {data.daily && (
        <div className="w-full mt-6 flex flex-col gap-4">
          <h3 className="font-body text-on-surface-variant font-medium text-left uppercase text-sm tracking-widest pl-2">7-Day Outlook</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
            {data.daily.time.slice(0, 7).map((time: string, index: number) => {
               const maxTemp = data.daily.temperature_2m_max[index];
               const minTemp = data.daily.temperature_2m_min[index];
               const code = data.daily.weather_code[index];
               const dateObj = new Date(time);
               const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(dateObj);

               return (
                  <div key={time} className="glass-panel rounded-xl p-4 flex flex-col items-center justify-between text-center gap-4 transition-transform hover:-translate-y-1">
                    <span className="font-label text-on-surface-variant text-xs font-semibold">{index === 0 ? "Today" : dayName}</span>
                    <div className="scale-75">{getWeatherIcon(code)}</div>
                    <div className="flex flex-col">
                      <span className="text-on-surface font-body font-medium text-lg">{Math.round(maxTemp)}°</span>
                      <span className="text-outline text-xs">{Math.round(minTemp)}°</span>
                    </div>
                  </div>
               );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
