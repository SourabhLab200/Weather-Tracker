import { Header } from "@/components/Header";
import { WeatherDisplay } from "@/components/WeatherDisplay";
import { WeatherInit } from "@/components/WeatherInit";

export default function Home() {
  return (
    <main className="min-h-screen relative flex flex-col items-center bg-surface w-full overflow-x-hidden">
      {/* Ambient Overlay Layer */}
      <div className="fixed inset-0 bg-gradient-to-br from-surface via-surface-container-low to-surface -z-10" />
      
      <div className="w-full max-w-[1440px] px-6 lg:px-12 flex flex-col items-center justify-start relative z-10 py-10">
        <Header />
        <WeatherInit />
        
        <div className="w-full flex flex-col items-center justify-start mt-8">
          <WeatherDisplay />
        </div>
      </div>
    </main>
  );
}
