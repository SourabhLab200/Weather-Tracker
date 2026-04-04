import { motion } from "framer-motion";
import { Wind, Droplets, Sun, Eye } from "lucide-react";
import { get3DWeatherState } from "./ThreeWeatherStage";

interface MetricGridProps {
  windSpeed: number;
  humidity: number;
  uvIndex?: number;
  visibility?: number;
  weatherCode: number;
}

export function MetricGrid({ windSpeed, humidity, uvIndex = 0, visibility = 0, weatherCode }: MetricGridProps) {
  const metrics = [
    { label: "Humidity", value: `${humidity}%`, icon: <Droplets size={20} />, subtext: "Relative" },
    { label: "Wind Speed", value: `${windSpeed} km/h`, icon: <Wind size={20} />, subtext: "Northeast" },
    { label: "UV Index", value: `High ${uvIndex}`, icon: <Sun size={20} />, subtext: "Moderate" },
    { label: "Visibility", value: `${(visibility / 1000).toFixed(0)} km`, icon: <Eye size={20} />, subtext: "Very Clear" }
  ];

  return (
    <div className="grid grid-cols-2 gap-6">
      {metrics.map((metric, i) => (
        <motion.div
          key={metric.label}
          whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
          className="glass-panel p-6 flex flex-col justify-between min-h-[160px] rounded-2xl group transition-all duration-500 neon-cyan"
        >
          <div className="flex flex-col gap-1">
            <div className="flex items-center text-slate-100 mb-3">
              <div className="p-2 rounded-xl bg-white/5 mr-3 group-hover:bg-white/10 transition-colors border border-white/5 shadow-inner">
                {metric.icon}
              </div>
              <span className="font-label text-[10px] uppercase tracking-[0.2em] font-bold opacity-70 group-hover:opacity-100 transition-opacity">{metric.label}</span>
            </div>
            <p className="text-3xl font-display font-medium text-slate-100 tracking-tight">{metric.value}</p>
          </div>
          <span className="text-[11px] text-slate-400 font-label font-bold uppercase tracking-wider">{metric.subtext}</span>
        </motion.div>
      ))}
    </div>
  );
}
