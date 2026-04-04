"use client";

import { useWeatherStore } from "@/store/useWeatherStore";
import { useWeather } from "@/hooks/useWeather";
import { motion, Variants } from "framer-motion";
import { ThreeWeatherStage, get3DWeatherState } from "./ThreeWeatherStage";
import { HourlyForecast } from "./HourlyForecast";
import { MetricGrid } from "./MetricGrid";
import { Sun, Cloud, CloudRain, Snowflake, Info, Calendar, Shirt, Terminal, Loader2, Check, Sparkles, FileDown } from "lucide-react";
import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";

// Simple weather code to icon mapper with neon glow
function getWeatherIcon(code: number) {
  if (code === 0 || code === 1) return <Sun size={28} className="text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.8)]" />;
  if (code === 2 || code === 3) return <Cloud size={28} className="text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.8)]" />;
  if (code >= 51 && code <= 67) return <CloudRain size={28} className="text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]" />;
  if (code >= 71 && code <= 86) return <Snowflake size={28} className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />;
  return <Cloud size={28} className="text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.8)]" />;
}

function getClothingRecommendation(temp: number) {
  if (temp > 25) return "Lightweight fabrics and UV protection recommended.";
  if (temp > 15) return "Standard cotton layers with a light outer shell.";
  if (temp > 5) return "Thermal base layers and insulated mid-layers advised.";
  return "Heavy Arctic-grade insulation required for stabilization.";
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
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportReady, setReportReady] = useState(false);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const handleExportPDF = async () => {
    const currentLocation = location;
    if (!dashboardRef.current || !data || !currentLocation) return;
    
    setIsGenerating(true);
    document.body.classList.add("exporting-pdf");
    
    try {
      // Use html-to-image for better support of modern CSS color spaces
      const imgData = await toPng(dashboardRef.current, {
        quality: 1.0,
        backgroundColor: "#020617",
        pixelRatio: 2,
        width: dashboardRef.current.scrollWidth,
        height: dashboardRef.current.scrollHeight,
        style: {
          padding: '0',
          margin: '0',
        },
        filter: (node) => {
          // Ignore WebGL canvas and other potentially problematic elements
          const tagName = (node as HTMLElement).tagName?.toLowerCase();
          return tagName !== "canvas";
        }
      });
      
      const imgWidth = 210;
      const imgHeight = (dashboardRef.current.scrollHeight * imgWidth) / dashboardRef.current.scrollWidth;
      
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: [imgWidth, imgHeight]
      });
      
      pdf.setProperties({
        title: `Weather Analysis - ${currentLocation.name}`,
        subject: "Atmospheric Telemetry Report",
        creator: "WeatherEthereal Protocol",
      });

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      
      // Footer/Compliance
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text(`Data Source: Open-Meteo Integration | Timestamp: ${new Date().toLocaleString()}`, 10, pdf.internal.pageSize.height - 10);
      
      pdf.save(`Weather_Report_${currentLocation.name.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`);
      
      setReportReady(true);
      setTimeout(() => setReportReady(false), 3000);
    } catch (err) {
      console.error("PDF Export Protocol Failure:", err);
    } finally {
      setIsGenerating(false);
      document.body.classList.remove("exporting-pdf");
    }
  };

  if (!location) {
    return (
      <div className="glass-panel w-full max-w-5xl min-h-[200px] rounded-[2rem] p-12 mt-12 flex items-center justify-center text-slate-400 z-10 transition-all duration-500 font-display text-lg tracking-tight">
        Atmospheric sensors offline. Initialize search sequence to stabilize telemetry.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="w-full max-w-5xl mt-12 flex flex-col gap-10 animate-pulse z-10">
        <div className="glass-panel h-[500px] rounded-[3rem] w-full bg-white/5 border border-white/5" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="glass-panel h-64 rounded-[2rem] w-full" />
            <div className="grid grid-cols-2 gap-6">
              <div className="glass-panel h-40 rounded-2xl" />
              <div className="glass-panel h-40 rounded-2xl" />
            </div>
          </div>
          <div className="lg:col-span-4">
             <div className="glass-panel h-full rounded-[2.5rem] w-full min-h-[400px]" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !data?.current) {
    return (
      <div className="glass-panel border-red-500/50 text-red-400 w-full max-w-5xl min-h-[200px] rounded-[2rem] p-12 mt-12 flex flex-col items-center justify-center z-10 gap-4">
        <Terminal size={32} />
        <p className="font-display text-lg">Hardware exception: Failed to capture atmospheric telemetry.</p>
      </div>
    );
  }

  const current = data.current;
  const weatherState = get3DWeatherState(current.weather_code);

  return (
    <motion.div 
      ref={dashboardRef}
      layout
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-7xl mt-24 flex flex-col gap-10 z-10 p-16 pb-20 overflow-visible"
    >
      
      {/* Immersive Weather Hero */}
      <motion.section variants={itemVariants} className="relative w-full h-[540px] rounded-[3.5rem] overflow-hidden group border border-white/5 shadow-2xl">
        {/* R3F Stage Background */}
        <div className="absolute inset-0 z-0 bg-[#020617]" data-html2canvas-ignore="true">
          <ThreeWeatherStage weatherCode={current.weather_code} />
          {/* Depth Masks */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,transparent_0%,#020617_85%)] opacity-80" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent z-10" />

        {/* Content Overlay */}
        <div className="relative z-20 h-full p-16 flex flex-col justify-between transition-all duration-1000 neon-cyan">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              <span className="text-slate-400 font-label font-bold tracking-[0.4em] uppercase text-[9px]">Sensor Node: ACTIVE</span>
            </div>
            <h2 className="text-8xl font-display font-medium text-slate-100 tracking-tighter flex items-center gap-6">
              {location.name}
              <div className="px-5 py-2 rounded-full glass-card border border-white/5 text-slate-400 font-label tracking-[0.2em] text-[10px] uppercase align-middle mt-4 shadow-inner">
                v4.0.2 Stable
              </div>
            </h2>
          </div>

          <div className="flex items-end justify-between">
            <div className="flex flex-col gap-2">
               <div className="flex items-start">
                  <span className="text-[160px] leading-[0.8] font-display font-light text-slate-100 tracking-tighter drop-shadow-2xl">
                    {Math.round(current.temperature_2m)}
                  </span>
                  <span className="text-5xl mt-6 ml-4 text-slate-400 font-light italic">°C</span>
               </div>
               
               <div className="flex items-center gap-5 mt-8 border-l-2 border-white/5 pl-6">
                 <div className="flex flex-col">
                    <span className="text-[10px] font-label font-bold text-slate-500 uppercase tracking-widest mb-1">Perception</span>
                    <span className="text-2xl font-display text-slate-300 font-medium tracking-tight">
                      Feels like {Math.round(current.apparent_temperature)}°
                    </span>
                 </div>
                 <div className="w-1 h-1 rounded-full bg-slate-700 mx-2" />
                 <div className="flex flex-col">
                    <span className="text-[10px] font-label font-bold text-slate-500 uppercase tracking-widest mb-1">Condition</span>
                    <span className="text-2xl font-display text-slate-300 font-medium tracking-tight capitalize">
                      {weatherState} Observed
                    </span>
                 </div>
               </div>
            </div>

            {/* Advisor Module */}
            <motion.div 
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-8 rounded-[2.5rem] border border-white/10 max-w-[340px] shadow-2xl backdrop-blur-3xl transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 shadow-inner">
                  <Shirt size={22} className="text-slate-100" />
                </div>
                <span className="text-slate-100 font-label font-bold text-[11px] uppercase tracking-[0.2em]">Environment Protocol</span>
              </div>
              <p className="text-slate-400 text-[13px] leading-[1.6] font-display">
                {getClothingRecommendation(current.temperature_2m)} Adaptive thermal shielding active.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Analytical View: Metrics & Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 flex flex-col gap-10">
          <HourlyForecast hourly={data.hourly} weatherCode={current.weather_code} />
          
          <MetricGrid 
            windSpeed={current.wind_speed_10m} 
            humidity={current.relative_humidity_2m} 
            uvIndex={current.uv_index}
            visibility={current.visibility}
            weatherCode={current.weather_code}
          />
        </div>

        {/* Temporal Outlook */}
        <aside className="lg:col-span-4">
          <motion.div 
            variants={itemVariants}
            className="glass-panel h-full rounded-[3.5rem] p-10 flex flex-col gap-10 transition-all duration-1000 neon-cyan"
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-slate-100 text-2xl font-medium tracking-tight">Temporal Projection</h3>
                <span className="text-[10px] font-label font-bold text-slate-500 uppercase tracking-[0.3em]">7-Day Forecast</span>
              </div>
              <Calendar size={22} className="text-slate-400" />
            </div>
            
            <div className="flex flex-col gap-5">
              {data.daily?.time.slice(0, 7).map((date: string, i: number) => (
                <motion.div 
                  key={date} 
                  whileHover={{ x: 8, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                  className="flex items-center justify-between p-5 rounded-[1.5rem] glass-card border border-white/5 group transition-all duration-300 cursor-pointer"
                >
                  <div className="flex flex-col">
                    <span className="text-slate-500 font-label font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
                      {i === 0 ? "Today" : new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(new Date(date))}
                    </span>
                    <span className="text-slate-200 font-display font-medium">{new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</span>
                  </div>
                  
                  <div className="opacity-80 group-hover:opacity-100 transition-opacity scale-110">
                    {getWeatherIcon(data.daily.weather_code[i])}
                  </div>
                  
                  <div className="flex flex-col items-end">
                    <span className="text-slate-100 font-display font-medium text-xl tracking-tight">{Math.round(data.daily.temperature_2m_max[i])}°</span>
                    <span className="text-slate-500 font-display font-medium text-sm">{Math.round(data.daily.temperature_2m_min[i])}°</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <button 
              onClick={handleExportPDF}
              disabled={isGenerating}
              className={`mt-12 w-full py-6 rounded-3xl font-display font-bold text-xs uppercase tracking-[0.3em] transition-all active:scale-95 flex items-center justify-center gap-3 ${
                reportReady 
                  ? "bg-emerald-500 text-white shadow-[0_0_30px_rgba(16,185,129,0.4)]" 
                  : "bg-white text-[#020617] hover:bg-slate-200 shadow-[0_25px_50px_-12px_rgba(255,255,255,0.25)]"
              }`}
            >
              {isGenerating ? (
                <>
                  <Loader2 size={16} className="animate-spin text-cyan-500" />
                  Generating Archive...
                </>
              ) : reportReady ? (
                <>
                  <Check size={16} />
                  Export Optimized
                </>
              ) : (
                <>
                  <FileDown size={14} />
                  Export Analysis PDF
                </>
              )}
            </button>
          </motion.div>
        </aside>
      </div>
    </motion.div>
  );
}
