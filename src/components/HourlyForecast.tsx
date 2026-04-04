import { motion } from "framer-motion";
import { Sun, Cloud, CloudRain, Snowflake, ChevronLeft, ChevronRight } from "lucide-react";
import { get3DWeatherState } from "./ThreeWeatherStage";
import { useRef } from "react";

interface HourlyForecastProps {
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
  };
  weatherCode: number;
}

function getWeatherIcon(code: number) {
  if (code === 0 || code === 1) return <Sun size={24} className="text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.8)]" />;
  if (code === 2 || code === 3) return <Cloud size={24} className="text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.8)]" />;
  if (code >= 51 && code <= 67) return <CloudRain size={24} className="text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]" />;
  if (code >= 71 && code <= 86) return <Snowflake size={24} className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />;
  return <Cloud size={24} className="text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.8)]" />;
}

export function HourlyForecast({ hourly, weatherCode }: HourlyForecastProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Get next 24 hours
  const now = new Date();
  const next24 = hourly.time.map((t, i) => ({
    time: t,
    temp: hourly.temperature_2m[i],
    code: hourly.weather_code[i]
  })).filter(item => new Date(item.time) >= now).slice(0, 24);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel w-full rounded-[2rem] p-8 flex flex-col gap-6 overflow-hidden relative transition-all duration-700 neon-cyan"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display text-slate-100 text-xl font-medium tracking-tight">24-Hour Atmospheric Flow</h3>
        <div className="flex gap-3">
           <button 
             onClick={() => scroll('left')}
             className="p-2.5 rounded-full glass-card hover:bg-white/10 transition-all border border-white/5 active:scale-90"
             aria-label="Scroll left"
           >
              <ChevronLeft size={18} className="text-slate-400" />
           </button>
           <button 
             onClick={() => scroll('right')}
             className="p-2.5 rounded-full glass-card hover:bg-white/10 transition-all border border-white/5 active:scale-90"
             aria-label="Scroll right"
           >
              <ChevronRight size={18} className="text-slate-400" />
           </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-6 scrollbar-hide snap-x scroll-smooth"
      >
        {next24.map((item) => {
          const date = new Date(item.time);
          const hour = date.getHours();
          const displayTime = hour === now.getHours() ? "Now" : `${hour}:00`;

          return (
            <motion.div
              key={item.time}
              whileHover={{ y: -4, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
              className="flex-shrink-0 w-[100px] glass-card rounded-2xl p-5 flex flex-col items-center gap-4 snap-start transition-all duration-300"
            >
              <span className="text-slate-400 text-[11px] font-label font-bold tracking-widest uppercase">{displayTime}</span>
              <div className="py-2">
                {getWeatherIcon(item.code)}
              </div>
              <span className="text-slate-100 text-xl font-display font-medium">{Math.round(item.temp)}°</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
