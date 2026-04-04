import { Header } from "@/components/Header";
import { WeatherDisplay } from "@/components/WeatherDisplay";
import { WeatherInit } from "@/components/WeatherInit";

export default function Home() {
  return (
    <main className="min-h-screen relative flex flex-col">
      {/* Dynamic Background Base */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface to-surface-container-low -z-10 transition-colors duration-1000" />
      
      <Header />
      <WeatherInit />
      
      <div className="flex-1 flex flex-col items-center justify-start pt-12 p-6 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-medium tracking-tighter text-on-surface mb-2">
          Atmospheric Precision
        </h1>
        <p className="text-sm text-on-surface-variant max-w-lg mb-8 font-light">
          Calibrate your environmental sensors manually or via GPS.
        </p>
        
        <WeatherDisplay />
      </div>
    </main>
  );
}
