"use client";

import { useEffect, useState } from "react";
import { SearchBar } from "./SearchBar";
import { motion } from "framer-motion";
import { Bell, ShieldCheck } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`w-full fixed top-0 left-0 right-0 py-8 px-10 z-[100] transition-all duration-500 ${scrolled ? 'backdrop-blur-2xl bg-black/40 border-b border-white/5 py-6' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] px-10 py-5 shadow-2xl relative">
        <div className="flex items-center gap-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group cursor-pointer flex items-center gap-6"
          >
            <div className="w-11 h-11 rounded-2xl bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                 <ShieldCheck size={22} className="text-cyan-400" />
            </div>
            <h1 className="text-2xl font-display font-medium text-slate-100 tracking-tighter group-hover:scale-105 transition-transform flex items-center gap-6">
              Atmospheric Precision
              <div className="hidden lg:flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/5 whitespace-nowrap">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                 <span className="text-[10px] font-label font-bold text-slate-500 uppercase tracking-[0.4em] opacity-80">Telemetry Active</span>
              </div>
            </h1>
          </motion.div>
        </div>

        <div className="flex items-center flex-1 justify-end ml-20">
          <div className="w-full h-12 relative group">
            <SearchBar />
            <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-white/30 pointer-events-none transition-colors" />
          </div>
        </div>
      </div>
    </header>
  );
}
