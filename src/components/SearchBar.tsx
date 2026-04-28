import { Search, X } from 'lucide-react';
import { useRef } from 'react';

interface SearchBarProps {
  query: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ query, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="relative w-full max-w-2xl">
      <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for any movie..."
        className="w-full rounded-xl border border-zinc-700/50 bg-zinc-900/80 py-4 pl-12 pr-12 text-white placeholder-zinc-500 backdrop-blur-sm transition-all duration-300 focus:border-red-500/50 focus:outline-none focus:ring-2 focus:ring-red-500/20"
        autoFocus
      />
      {query && (
        <button
          onClick={() => {
            onChange('');
            inputRef.current?.focus();
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 transition-colors hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
