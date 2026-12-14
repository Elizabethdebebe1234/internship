
import { Search as SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

function Search({ search, onSearchChange }: SearchProps) {
  return (
    <div className="relative w-full max-w-[420px]">
      <SearchIcon
        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-slate-400"
        size={18}
      />

      <Input
        type="text"
        placeholder="Search by student name or booking ID..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 text-sm text-slate-800 shadow-sm transition-colors placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-blue-500"
      />
    </div>
  );
}

export default Search;
