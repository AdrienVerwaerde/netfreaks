"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim().length >= 3) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const clearSearch = () => {
    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit} className="relative max-w-2xl">
      <button type="submit" className="hover:cursor-pointer">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
      </button>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for movies..."
        className="w-full bg-cyan-900/30 text-white pl-12 pr-12 py-3 rounded-lg 
                 border border-cyan-800 focus:border-cyan-500 focus:outline-none
                 transition-colors"
        minLength={3}
      />

      {query && (
        <button
          type="button"
          onClick={clearSearch}
          className="cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 
                   hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </form>
  );
}
