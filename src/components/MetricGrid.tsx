"use client";

import { motion } from "framer-motion";
import { Wind, Droplets, Sun, Eye } from "lucide-react";

interface MetricGridProps {
  windSpeed: number;
  humidity: number;
  uvIndex?: number;
  visibility?: number;
}

export function MetricGrid({ windSpeed, humidity, uvIndex = 0, visibility = 0 }: MetricGridProps) {
  const metrics = [
    { label: "Humidity", value: `${humidity}%`, icon: <Droplets size={20} />, subtext: "Relative" },
    { label: "Wind Speed", value: `${windSpeed} km/h`, icon: <Wind size={20} />, subtext: "Northeast" }, // Direction can be added if available
    { label: "UV Index", value: `High ${uvIndex}`, icon: <Sun size={20} />, subtext: "Moderate" },
    { label: "Visibility", value: `${(visibility / 1000).toFixed(0)} km`, icon: <Eye size={20} />, subtext: "Very Clear" }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {metrics.map((metric, i) => (
        <motion.div
          key={metric.label}
          whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.03)" }}
          className="glass-panel p-6 flex flex-col justify-between min-h-[160px] rounded-2xl group border border-[color-mix(in_srgb,var(--color-outline)_8%,transparent)]"
        >
          <div className="flex flex-col gap-1">
            <div className="flex items-center text-secondary mb-2">
              <div className="p-1.5 rounded-lg bg-secondary/10 mr-3 group-hover:bg-secondary/20 transition-colors">
                {metric.icon}
              </div>
              <span className="font-label text-[10px] uppercase tracking-[0.2em]">{metric.label}</span>
            </div>
            <p className="text-2xl font-headline font-bold text-on-surface">{metric.value}</p>
          </div>
          <span className="text-[11px] text-on-surface-variant font-medium opacity-60">{metric.subtext}</span>
        </motion.div>
      ))}
    </div>
  );
}
