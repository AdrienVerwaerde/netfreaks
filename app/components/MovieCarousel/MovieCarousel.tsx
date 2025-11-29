"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import MovieCards from "@/app/components/Cards/MovieCards";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Movie } from "@/app/types/tmdb";

interface MovieCarouselProps {
  movies: Movie[];
  itemsPerPage: number;
}

export default function MovieCarousel({ movies }: MovieCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const resizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced resize handler (useCallback to prevent excessive state updates during window resize)
  const updateItemsPerPage = useCallback(() => {
    if (resizeTimeoutRef.current) {
      clearTimeout(resizeTimeoutRef.current);
    }

    resizeTimeoutRef.current = setTimeout(() => {
      let newItemsPerPage = 5;

      if (window.innerWidth < 640) {
        newItemsPerPage = 2;
      } else if (window.innerWidth < 768) {
        newItemsPerPage = 3;
      } else if (window.innerWidth < 1024) {
        newItemsPerPage = 4;
      }

      setItemsPerPage(newItemsPerPage);
      setCurrentIndex(0);
    }, 150); // Debounce delay
  }, []);

  useEffect(() => {
    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);

    return () => {
      window.removeEventListener("resize", updateItemsPerPage);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [updateItemsPerPage]);

  // Calculate pagination values (useMemo to prevent recalculating these values on every render)
  const paginationData = useMemo(() => {
    const totalPages = Math.ceil(movies.length / itemsPerPage);
    const canGoPrevious = currentIndex > 0;
    const canGoNext = currentIndex < totalPages - 1;
    const startIndex = currentIndex * itemsPerPage;
    const currentMovies = movies.slice(startIndex, startIndex + itemsPerPage);

    return {
      totalPages,
      canGoPrevious,
      canGoNext,
      currentMovies,
    };
  }, [movies, itemsPerPage, currentIndex]);

  // Memorize event handlers (useMemo to prevent recreating functions on every render)
  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const totalPages = Math.ceil(movies.length / itemsPerPage);
      return Math.min(totalPages - 1, prev + 1);
    });
  }, [movies.length, itemsPerPage]);

  const goToPage = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // Generate pagination dots array (only when totalPages changes)
  const paginationDots = useMemo(
    () => Array.from({ length: paginationData.totalPages }),
    [paginationData.totalPages]
  );

  return (
    <div className="relative">
      {/* Previous Button */}
      {paginationData.canGoPrevious && (
        <button
          onClick={handlePrevious}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-cyan-500 hover:bg-cyan-600 text-white p-2 rounded-full -ml-4 cursor-pointer transition-colors"
          aria-label="Previous movies"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
      )}

      {/* Movies Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 transition-all duration-300">
        {paginationData.currentMovies.map((movie) => (
          <MovieCards movie={movie} key={movie.id} />
        ))}
      </div>

      {/* Next Button */}
      {paginationData.canGoNext && (
        <button
          onClick={handleNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-cyan-500 hover:bg-cyan-600 text-white p-2 rounded-full -mr-4 cursor-pointer transition-colors"
          aria-label="Next movies"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      )}

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {paginationDots.map((_, index) => (
          <button
            key={index}
            onClick={() => goToPage(index)}
            className={`cursor-pointer w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-cyan-500 w-8"
                : "bg-cyan-800 hover:bg-cyan-500"
            }`}
            aria-label={`Go to page ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
