"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";

interface SearchBoxProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export default function SearchBox({
  placeholder = "Search...",
  value = "",
  onChange,
}: SearchBoxProps) {
  const [search, setSearch] = useState(value);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;

    setSearch(value);

    onChange?.(value);
  };

  const clearSearch = () => {
    setSearch("");

    onChange?.("");
  };

  return (
    <div className="relative w-full max-w-md">

      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        value={search}
        onChange={handleChange}
        placeholder={placeholder}
        className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-11 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-300 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
      />

      {search.length > 0 && (
        <button
          type="button"
          onClick={clearSearch}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={16} />
        </button>
      )}

    </div>
  );
}