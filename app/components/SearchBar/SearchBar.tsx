"use client";

import { useState, FormEvent, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [placeholder, setPlaceholder] = useState("Search...");
  const router = useRouter();

  // useRef to focus search input directly on mount
  const inputRef = useRef<HTMLInputElement>(null);
  // Focus again if screen size changes
  const resizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []); // Empty dependency array = runs once on mount

  useEffect(() => {
    const updatePlaceholder = () => {
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }

      resizeTimeoutRef.current = setTimeout(() => {
        setPlaceholder(
          window.innerWidth >= 768 ? "Search for movies..." : "Search..."
        );
      }, 150);
    };

    updatePlaceholder();
    window.addEventListener("resize", updatePlaceholder);

    return () => {
      window.removeEventListener("resize", updatePlaceholder);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim().length >= 3) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      inputRef.current?.blur();
    }
  };

  const clearSearch = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="relative max-w-2xl">
      <button type="submit" className="hover:cursor-pointer">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-background" />
      </button>
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-40 md:w-full bg-cyan-900/30 text-white pl-12 pr-10 py-2 rounded-lg 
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
