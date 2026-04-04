"use client";

import { useWeatherStore } from "@/store/useWeatherStore";
import { useWeather } from "@/hooks/useWeather";
import { Cloud, Droplets, Wind, Sun, CloudRain } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { ThreeWeatherStage } from "./ThreeWeatherStage";

// Simple weather code to icon mapper
function getWeatherIcon(code: number) {
  if (code === 0) return <Sun size={64} className="text-tertiary-container drop-shadow-md" />;
  if (code >= 1 && code <= 3) return <Cloud size={64} className="text-secondary drop-shadow-md" />;
  if (code >= 51 && code <= 67) return <CloudRain size={64} className="text-secondary-container drop-shadow-md" />;
  return <Cloud size={64} className="text-outline drop-shadow-sm" />;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function WeatherDisplay() {
  const { location } = useWeatherStore();
  const { data, isLoading, error } = useWeather();

  if (!location) {
    return (
      <div className="glass-panel w-full max-w-4xl min-h-[200px] rounded-[1.5rem] p-8 mt-12 flex items-center justify-center text-on-surface-variant z-10 transition-all duration-500">
        No location selected. Search or track location to initialize environmental sensors.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="glass-panel w-full max-w-4xl min-h-[200px] rounded-[1.5rem] p-8 mt-12 flex flex-col gap-6 animate-pulse z-10">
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
      <div className="glass-panel border-error text-error w-full max-w-4xl min-h-[200px] rounded-[1.5rem] p-8 mt-12 flex items-center justify-center z-10">
        Error capturing atmospheric telemetry.
      </div>
    );
  }

  if (!data?.current) return null;

  const current = data.current;

  return (
    <motion.div 
      layout
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mt-12 flex flex-col gap-6 z-10"
    >
      
      {/* Current Hero */}
      <motion.div variants={itemVariants} className="glass-panel w-full min-h-[320px] rounded-[1.5rem] p-8 flex flex-col items-start justify-center shadow-lg relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out pointer-events-none z-20" />
        
        {/* Immersive 3D Background */}
        <div className="absolute inset-0 z-0 opacity-80 transition-opacity duration-700 group-hover:opacity-100">
           <div className="absolute inset-0 z-10 bg-gradient-to-t from-surface/40 via-transparent to-surface/20 pointer-events-none" />
           <ThreeWeatherStage weatherCode={current.weather_code} />
        </div>

        <div className="z-10 text-left relative">
          <h2 className="text-headline-md font-headline text-on-surface mb-2 tracking-tight drop-shadow-sm">{location.name}</h2>
          <div className="text-[6rem] leading-none font-display font-bold text-surface-tint tracking-tighter mb-4 drop-shadow-lg">
             {Math.round(current.temperature_2m)}°
          </div>
          
          <div className="flex items-center gap-3">
            <p className="text-on-surface-variant text-xs font-label uppercase tracking-[0.2em] bg-surface/40 backdrop-blur-md px-4 py-2 rounded-full border border-surface-tint/20 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-surface-tint animate-pulse" />
              Environmental Sync Calibrated
            </p>
          </div>
        </div>
      </motion.div>

      {/* Metrics Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div whileHover={{ scale: 1.02 }} className="glass-card-high rounded-xl p-6 flex flex-col justify-center shadow-[0_20px_40px_rgba(0,0,0,0.08)] relative overflow-hidden group border border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)]">
           <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
           <div className="flex items-center text-outline mb-3 z-10">
             <Wind size={20} className="mr-2" />
             <span className="font-label text-sm uppercase tracking-wide">Wind Speed</span>
           </div>
           <p className="text-title-md font-body text-on-surface text-2xl z-10">{current.wind_speed_10m} km/h</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} className="glass-card-high rounded-xl p-6 flex flex-col justify-center shadow-[0_20px_40px_rgba(0,0,0,0.08)] relative overflow-hidden group border border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)]">
           <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
           <div className="flex items-center text-outline mb-3 z-10">
             <Droplets size={20} className="mr-2" />
             <span className="font-label text-sm uppercase tracking-wide">Humidity</span>
           </div>
           <p className="text-title-md font-body text-on-surface text-2xl z-10">{current.relative_humidity_2m}%</p>
        </motion.div>
      </motion.div>

      {/* 7-Day Forecast */}
      {data.daily && (
        <motion.div variants={itemVariants} className="w-full mt-6 flex flex-col gap-4">
          <h3 className="font-body text-on-surface-variant font-medium text-left uppercase text-sm tracking-widest pl-2 drop-shadow-sm">7-Day Outlook</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
            {data.daily.time.slice(0, 7).map((time: string, index: number) => {
               const maxTemp = data.daily.temperature_2m_max[index];
               const minTemp = data.daily.temperature_2m_min[index];
               const code = data.daily.weather_code[index];
               const dateObj = new Date(time);
               const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(dateObj);

               return (
                  <motion.div 
                    key={time} 
                    whileHover={{ scale: 1.05, y: -4 }}
                    className="glass-panel border-t border-[color-mix(in_srgb,var(--color-surface-tint)_20%,transparent)] rounded-xl p-4 flex flex-col items-center justify-between text-center gap-4 shadow-sm hover:shadow-lg transition-shadow relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <span className="font-label text-on-surface-variant text-xs font-semibold z-10">{index === 0 ? "Today" : dayName}</span>
                    <div className="scale-75 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] z-10">{getWeatherIcon(code)}</div>
                    <div className="flex flex-col z-10">
                      <span className="text-on-surface font-body font-medium text-lg">{Math.round(maxTemp)}°</span>
                      <span className="text-outline text-xs font-medium">{Math.round(minTemp)}°</span>
                    </div>
                  </motion.div>
               );
            })}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
