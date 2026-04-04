"use client";

import { useWeatherStore } from "@/store/useWeatherStore";
import { useWeather } from "@/hooks/useWeather";
import { motion, Variants } from "framer-motion";
import { ThreeWeatherStage } from "./ThreeWeatherStage";
import { HourlyForecast } from "./HourlyForecast";
import { MetricGrid } from "./MetricGrid";
import { MapPin, Info, Sun, Cloud, CloudRain } from "lucide-react";

// Simple weather code to icon mapper
function getWeatherIcon(code: number) {
  if (code === 0) return <Sun size={64} className="text-tertiary-container drop-shadow-md" />;
  if (code >= 1 && code <= 3) return <Cloud size={64} className="text-secondary drop-shadow-md" />;
  if (code >= 51 && code <= 67) return <CloudRain size={64} className="text-secondary-container drop-shadow-md" />;
  return <Cloud size={64} className="text-outline drop-shadow-sm" />;
}

function getClothingRecommendation(temp: number, code: number) {
  if (temp > 25) return "T-shirt and shorts recommended for current thermal conditions.";
  if (temp > 15) return "Light jacket or hoodie suggested for this temperature.";
  if (temp > 5) return "Warm sweater and trousers recommended.";
  return "Heavy coat and thermals needed for maximum atmospheric protection.";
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
      className="w-full max-w-5xl mt-12 flex flex-col gap-8 z-10"
    >
      
      {/* Current Hero Area */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr,1fr] gap-8">
        {/* Main Hero Card */}
        <motion.div variants={itemVariants} className="glass-panel w-full min-h-[420px] rounded-[2rem] p-10 flex flex-col items-start justify-between shadow-2xl relative overflow-hidden group border border-[color-mix(in_srgb,var(--color-outline)_5%,transparent)]">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out pointer-events-none z-20" />
          
          {/* Immersive 3D Background - Full Container Shell */}
          <div className="absolute inset-0 z-0 opacity-90 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none">
             {/* Dynamic Alpha Mask for edge softening */}
             <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_80%_50%,transparent_0%,var(--color-surface)_100%)] pointer-events-none opacity-80" />
             <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent z-10 pointer-events-none" />
             <ThreeWeatherStage weatherCode={current.weather_code} />
          </div>

          <div className="z-20 relative w-full flex-1 flex flex-col justify-between">
            <div className="flex flex-col gap-1 mb-8">
               <div className="flex items-center gap-2 text-on-surface mb-2">
                 <h2 className="text-4xl font-display font-medium tracking-tight drop-shadow-sm">{location.name}</h2>
               </div>
               <p className="text-xs font-label font-bold text-surface-tint opacity-70 uppercase tracking-[0.2em]">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}
               </p>
            </div>

            <div className="flex items-end gap-12 mt-4 mb-4">
              <div className="flex flex-col">
                <div className="text-[140px] leading-[0.9] font-display font-medium text-on-surface tracking-tighter drop-shadow-2xl flex items-start">
                   {Math.round(current.temperature_2m)}
                   <span className="text-[60px] mt-4 ml-2 opacity-40 font-light">°</span>
                </div>
                <div className="flex items-center gap-4 mt-6">
                   <div className="flex flex-col border-l-2 border-surface-tint/20 pl-4">
                      <span className="text-[9px] uppercase font-label tracking-[0.2em] text-on-surface-variant font-bold opacity-50">Thermal State</span>
                      <span className="text-xl font-headline font-semibold text-on-surface">{Math.round(current.temperature_2m)}°</span>
                   </div>
                   
                   {/* Recommendation Box - Integrated Next to Temp */}
                   <div className="ml-6 glass-panel bg-surface-tint/5 border border-surface-tint/10 rounded-2xl p-6 max-w-[320px] shadow-sm backdrop-blur-2xl transition-all hover:bg-surface-tint/10">
                      <div className="flex items-center gap-3 mb-3 text-surface-tint">
                         <div className="w-5 h-5 rounded-full bg-surface-tint/10 flex items-center justify-center">
                            <Info size={12} />
                         </div>
                         <span className="text-[10px] font-label font-bold uppercase tracking-[0.2em]">Environmental Advisor</span>
                      </div>
                      <p className="text-[12px] leading-relaxed font-label font-bold text-on-surface-variant opacity-90 drop-shadow-sm">
                         {getClothingRecommendation(current.temperature_2m, current.weather_code)}
                      </p>
                   </div>
                </div>
              </div>
            </div>
            
            <div className="w-full flex items-center justify-between border-t border-[color-mix(in_srgb,var(--color-outline)_5%,transparent)] pt-10">
               <div className="flex items-center gap-3 opacity-70 hover:opacity-100 transition-opacity group/status">
                  <div className="w-2 h-2 rounded-full bg-surface-tint animate-pulse shadow-[0_0_8px_var(--color-surface-tint)]" />
                  <span className="text-[10px] font-label font-bold uppercase tracking-[0.3em] text-on-surface-variant group-hover:text-surface-tint transition-colors">Atmospheric Stream Active</span>
               </div>
               
               <div className="flex gap-4">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:bg-surface-tint/10 hover:text-surface-tint transition-all cursor-pointer border border-white/5 shadow-inner"
                  >
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
                  </motion.div>
                  <div className="h-11 px-6 glass-panel bg-surface-tint/10 border-surface-tint/30 rounded-2xl flex items-center justify-center gap-3 text-on-surface font-label font-bold text-[11px] uppercase tracking-[0.2em] shadow-lg">
                     <span className="w-1 h-1 rounded-full bg-surface-tint" />
                     Calibrated
                  </div>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Metric Grid - Smaller 2x2 Grid */}
        <motion.div variants={itemVariants}>
          <MetricGrid 
            windSpeed={current.wind_speed_10m} 
            humidity={current.relative_humidity_2m} 
            uvIndex={current.uv_index}
            visibility={current.visibility}
          />
        </motion.div>
      </div>

      {/* Hourly Forecast Row */}
      {data.hourly && (
        <motion.div variants={itemVariants}>
          <HourlyForecast hourly={data.hourly} />
        </motion.div>
      )}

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
