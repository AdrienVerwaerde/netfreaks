"use client";

import { useState, useEffect } from "react";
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

  // Media querries to set items per page
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(2);
      } else if (window.innerWidth < 768) {
        setItemsPerPage(3);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(4);
      } else {
        setItemsPerPage(5);
      }
      setCurrentIndex(0);
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const totalPages = Math.ceil(movies.length / itemsPerPage);
  const canGoPrevious = currentIndex > 0;
  const canGoNext = currentIndex < totalPages - 1;

  const handlePrevious = () => {
    if (canGoPrevious) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (canGoNext) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const startIndex = currentIndex * itemsPerPage;
  const currentMovies = movies.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="relative">
      {/* Previous Button */}
      {canGoPrevious && (
        <button
          onClick={handlePrevious}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-cyan-500 hover:bg-cyan-600 text-white p-2 rounded-full -ml-4 cursor-pointer"
          aria-label="Previous movies"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
      )}

      {/* Movies Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 transition-all duration-300">
        {currentMovies.map((movie) => (
          <MovieCards movie={movie} key={movie.id} />
        ))}
      </div>

      {/* Next Button */}
      {canGoNext && (
        <button
          onClick={handleNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-cyan-500 hover:bg-cyan-600 text-white p-2 rounded-full -mr-4 cursor-pointer"
          aria-label="Next movies"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      )}

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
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
