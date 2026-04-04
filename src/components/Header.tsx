import { SearchBar } from "./SearchBar";

export function Header() {
  return (
    <header className="w-full flex flex-col md:flex-row justify-between items-center py-6 px-6 md:px-12 z-50 relative gap-4">
      <div className="text-xl font-headline font-bold text-surface-tint tracking-tight flex items-center">
        Weather<span className="text-on-surface font-light ml-[1px]">Ethereal</span>
      </div>
      <SearchBar />
    </header>
  );
}
