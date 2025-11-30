"use client";

import { useState, useEffect, useRef, useCallback } from "react";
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

  // Memorize the close dropdown handler
  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, closeDropdown]);

  // Memorize apply filters function
  const applyFilters = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());

    // sort_by
    if (sortBy && sortBy !== "popularity.desc") {
      params.set("sort_by", sortBy);
    } else {
      params.delete("sort_by");
    }

    // genre
    if (selectedGenre) {
      params.set("genre", selectedGenre);
    } else {
      params.delete("genre");
    }

    // year
    if (year) {
      params.set("year", year);
    } else {
      params.delete("year");
    }

    const query = searchParams.get("q");
    const newUrl = query
      ? `${pathname}?q=${query}&${params.toString()}`
      : `${pathname}?${params.toString()}`;

    router.push(newUrl, { scroll: false });
    setIsOpen(false);
  }, [sortBy, selectedGenre, year, searchParams, pathname, router]);

  // Memorize reset filters function
  const resetFilters = useCallback(() => {
    setSortBy("popularity.desc");
    setSelectedGenre("");
    setYear("");

    const query = searchParams.get("q");
    const newUrl = query ? `${pathname}?q=${query}` : pathname;
    router.push(newUrl, { scroll: false });
    setIsOpen(false);
  }, [searchParams, pathname, router]);

  // Memorize toggle function
  const toggleDropdown = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  // Memoize change handlers
  const handleSortChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setSortBy(e.target.value);
    },
    []
  );

  const handleGenreChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setSelectedGenre(e.target.value);
    },
    []
  );

  const handleYearChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setYear(e.target.value);
    },
    []
  );

  const currentYear = new Date().getFullYear();

  // Memorize years array calculation (only recalculates if currentYear changes)
  const years = useCallback(() => {
    return Array.from({ length: 50 }, (_, i) => currentYear - i);
  }, [currentYear])();

  // Count active filters - use useMemo if you want to memoize the calculation
  const activeFiltersCount = [
    sortBy !== "popularity.desc",
    selectedGenre,
    year,
  ].filter(Boolean).length;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Filter Button */}
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-2 px-4 py-2 bg-cyan-900 dark:bg-cyan-900/30 hover:cursor-pointer text-white rounded-lg border border-cyan-500 dark:border-cyan-800 hover:dark:bg-cyan-900/50 hover:bg-cyan-700 focus:border-cyan-500 transition-colors relative"
      >
        <SlidersHorizontal className="w-5 h-5" />
        <span className="hidden sm:inline">Filters</span>
        {activeFiltersCount > 0 && (
          <span
            className="absolute -top-2 -right-2 bg-cyan-600 text-white 
                         text-xs w-5 h-5 rounded-full flex items-center justify-center"
            aria-label={`${activeFiltersCount} active filters`}
          >
            {activeFiltersCount}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-80 sm:w-96 bg-background dark:bg-foreground rounded-lg 
                    shadow-2xl border border-cyan-500 z-50 max-h-[80vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 className="text-lg text-foreground dark:text-background font-semibold flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 " />
              Filters
            </h3>
            <button
              onClick={closeDropdown}
              className="text-gray-400 hover:dark:text-background hover:text-cyan-500 transition-colors hover:cursor-pointer"
              aria-label="Close filters"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filters Content */}
          <div className="p-4 space-y-4">
            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-600 dark:text-gray-300">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={handleSortChange}
                className="w-full bg-cyan-900 dark:bg-cyan-900/30 text-white px-3 py-2 rounded-lg 
                         border border-cyan-800 hover:cursor-pointer focus:border-cyan-500 focus:outline-none"
              >
                <option
                  className="bg-background dark:bg-foreground text-foreground dark:text-background"
                  value="popularity.desc"
                >
                  Most Popular
                </option>
                <option
                  className="bg-background dark:bg-foreground text-foreground dark:text-background"
                  value="popularity.asc"
                >
                  Least Popular
                </option>
                <option
                  className="bg-background dark:bg-foreground text-foreground dark:text-background"
                  value="primary_release_date.desc"
                >
                  Newest First
                </option>
                <option
                  className="bg-background dark:bg-foreground text-foreground dark:text-background"
                  value="primary_release_date.asc"
                >
                  Oldest First
                </option>
                <option
                  className="bg-background dark:bg-foreground text-foreground dark:text-background"
                  value="title.asc"
                >
                  Title (A-Z)
                </option>
                <option
                  className="bg-background dark:bg-foreground text-foreground dark:text-background"
                  value="title.desc"
                >
                  Title (Z-A)
                </option>
              </select>
            </div>

            {/* Genre */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-600 dark:text-gray-300">
                Genre
              </label>
              <select
                value={selectedGenre}
                onChange={handleGenreChange}
                className="w-full bg-cyan-900 dark:bg-cyan-900/30 text-white px-3 py-2 rounded-lg 
                         border border-cyan-800 hover:cursor-pointer focus:border-cyan-500 focus:outline-none"
              >
                <option
                  className="bg-background dark:bg-foreground text-foreground dark:text-background"
                  value=""
                >
                  All Genres
                </option>
                {genres.map((genre) => (
                  <option
                    className="bg-background dark:bg-foreground text-foreground dark:text-background"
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
              <label className="block text-sm font-medium mb-2 text-gray-600 dark:text-gray-300">
                Release Year
              </label>
              <select
                value={year}
                onChange={handleYearChange}
                className="w-full bg-cyan-900 dark:bg-cyan-900/30 text-white px-3 py-2 rounded-lg 
                         border border-cyan-800 hover:cursor-pointer focus:border-cyan-500 focus:outline-none"
              >
                <option
                  className="bg-background dark:bg-foreground text-foreground dark:text-background"
                  value=""
                >
                  All Years
                </option>
                {years.map((y) => (
                  <option
                    className="bg-background dark:bg-foreground text-foreground dark:text-background"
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
            <Button
              onClick={resetFilters}
              className="flex-1 bg-cyan-900 dark:bg-cyan-900/30"
            >
              Reset
            </Button>
            <Button onClick={applyFilters}>Apply Filters</Button>
          </div>
        </div>
      )}
    </div>
  );
}
