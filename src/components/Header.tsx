import { SearchBar } from "./SearchBar";

export function Header() {
  return (
    <header className="w-full flex flex-col md:flex-row justify-between items-center py-6 px-12 z-50 relative gap-8">
      <div className="text-2xl font-display font-bold text-surface-tint tracking-tight flex items-center">
        Weather<span className="text-on-surface font-light ml-[1px]">Ethereal</span>
      </div>

      <div className="flex-1 max-w-xl mx-auto w-full">
        <SearchBar />
      </div>
    </header>
  );
}
