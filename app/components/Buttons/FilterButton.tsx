"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Genre } from "@/app/types/tmdb";
import { SlidersHorizontal, X } from "lucide-react";
import Button from "./Button";

interface FilterButtonProps {
  genres: Genre[];
}

export default function FilterButton({ genres }: FilterButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [sortBy, setSortBy] = useState(
    searchParams.get("sort_by") || "popularity.desc"
  );
  const [selectedGenre, setSelectedGenre] = useState(
    searchParams.get("genre") || ""
  );
  const [year, setYear] = useState(searchParams.get("year") || "");

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Scroll to All Movies section after navigation
  useEffect(() => {
    const scrollToSection = () => {
      const allMoviesSection = document.getElementById("all-movies");
      if (allMoviesSection) {
        const offset = 100; // Offset from top (adjust as needed)
        const elementPosition = allMoviesSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    };

    // Small delay to ensure DOM is updated
    const timer = setTimeout(scrollToSection, 100);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    // Handle sort_by
    if (sortBy && sortBy !== "popularity.desc") {
      params.set("sort_by", sortBy);
    } else {
      params.delete("sort_by");
    }

    // Handle genre
    if (selectedGenre) {
      params.set("genre", selectedGenre);
    } else {
      params.delete("genre");
    }

    // Handle year
    if (year) {
      params.set("year", year);
    } else {
      params.delete("year");
    }

    const query = searchParams.get("q");
    const newUrl = query
      ? `${pathname}?q=${query}&${params.toString()}`
      : `${pathname}?${params.toString()}`;

    router.push(newUrl);
    setIsOpen(false);
  };

  const resetFilters = () => {
    setSortBy("popularity.desc");
    setSelectedGenre("");
    setYear("");

    const query = searchParams.get("q");
    const newUrl = query ? `${pathname}?q=${query}` : pathname;
    router.push(newUrl);
    setIsOpen(false);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  // Count active filters
  const activeFiltersCount = [
    sortBy !== "popularity.desc",
    selectedGenre,
    year,
  ].filter(Boolean).length;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Filter Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-cyan-900/30 hover:cursor-pointer
                 text-white rounded-lg border border-cyan-800 hover:bg-cyan-900/50 focus:border-cyan-500 transition-colors
                 relative"
      >
        <SlidersHorizontal className="w-5 h-5" />
        <span className="hidden sm:inline">Filters</span>
        {activeFiltersCount > 0 && (
          <span
            className="absolute -top-2 -right-2 bg-cyan-600 text-white 
                         text-xs w-5 h-5 rounded-full flex items-center justify-center"
          >
            {activeFiltersCount}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-80 sm:w-96 bg-background rounded-lg 
                    shadow-2xl border border-cyan-500 z-50 max-h-[80vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5" />
              Filters
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors hover:cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filters Content */}
          <div className="p-4 space-y-4">
            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-cyan-900/30 text-white px-3 py-2 rounded-lg 
                         border border-cyan-800 hover:cursor-pointer focus:border-cyan-500 focus:outline-none"
              >
                <option className="bg-background" value="popularity.desc">
                  Most Popular
                </option>
                <option className="bg-background" value="popularity.asc">
                  Least Popular
                </option>
                <option
                  className="bg-background"
                  value="primary_release_date.desc"
                >
                  Newest First
                </option>
                <option
                  className="bg-background"
                  value="primary_release_date.asc"
                >
                  Oldest First
                </option>
                <option className="bg-background" value="title.asc">
                  Title (A-Z)
                </option>
                <option className="bg-background" value="title.desc">
                  Title (Z-A)
                </option>
              </select>
            </div>

            {/* Genre */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Genre
              </label>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full bg-cyan-900/30 text-white px-3 py-2 rounded-lg 
                         border border-cyan-800 hover:cursor-pointer focus:border-cyan-500 focus:outline-none"
              >
                <option className="bg-background" value="">
                  All Genres
                </option>
                {genres.map((genre) => (
                  <option
                    className="bg-background"
                    key={genre.id}
                    value={genre.id.toString()}
                  >
                    {genre.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Year */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Release Year
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full bg-cyan-900/30 text-white px-3 py-2 rounded-lg 
                         border border-cyan-800 hover:cursor-pointer focus:border-cyan-500 focus:outline-none"
              >
                <option className="bg-background" value="">
                  All Years
                </option>
                {years.map((y) => (
                  <option
                    className="bg-background"
                    key={y}
                    value={y.toString()}
                  >
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="w-full justify-end flex gap-2 p-4 border-t border-gray-700">
            <Button onClick={resetFilters} className="flex-1 bg-cyan-900/30">
              Reset
            </Button>
            <Button onClick={applyFilters}>Apply Filters</Button>
          </div>
        </div>
      )}
    </div>
  );
}
