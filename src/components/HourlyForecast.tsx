"use client";

import { motion } from "framer-motion";
import { Sun, Cloud, CloudRain, Snowflake } from "lucide-react";

interface HourlyForecastProps {
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
  };
}

function getWeatherIcon(code: number) {
  if (code === 0 || code === 1) return <Sun size={24} className="text-tertiary-container" />;
  if (code === 2 || code === 3) return <Cloud size={24} className="text-secondary" />;
  if (code >= 51 && code <= 67) return <CloudRain size={24} className="text-secondary-container" />;
  if (code >= 71 && code <= 86) return <Snowflake size={24} className="text-outline" />;
  return <Cloud size={24} className="text-outline" />;
}

export function HourlyForecast({ hourly }: HourlyForecastProps) {
  // Get next 24 hours
  const now = new Date();
  const next24 = hourly.time.map((t, i) => ({
    time: t,
    temp: hourly.temperature_2m[i],
    code: hourly.weather_code[i]
  })).filter(item => new Date(item.time) >= now).slice(0, 24);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel w-full rounded-[1.5rem] p-6 flex flex-col gap-4 overflow-hidden relative"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-headline text-on-surface text-lg font-semibold tracking-tight">24-Hour Atmospheric Flow</h3>
        <div className="flex gap-2">
           <button className="p-2 rounded-full glass-card hover:bg-surface-tint/10 transition-colors">
              <span className="sr-only">Previous</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
           </button>
           <button className="p-2 rounded-full glass-card hover:bg-surface-tint/10 transition-colors">
              <span className="sr-only">Next</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
           </button>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
        {next24.map((item, index) => {
          const date = new Date(item.time);
          const hour = date.getHours();
          const displayTime = hour === now.getHours() ? "Now" : `${hour}:00`;

          return (
            <motion.div
              key={item.time}
              whileHover={{ y: -4, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
              className="flex-shrink-0 w-[90px] glass-card rounded-2xl p-4 flex flex-col items-center gap-3 snap-start border border-[color-mix(in_srgb,var(--color-outline)_10%,transparent)] shadow-sm"
            >
              <span className="text-on-surface-variant text-[11px] font-label font-bold tracking-wider">{displayTime}</span>
              <div className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                {getWeatherIcon(item.code)}
              </div>
              <span className="text-on-surface text-lg font-headline font-bold">{Math.round(item.temp)}°</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
