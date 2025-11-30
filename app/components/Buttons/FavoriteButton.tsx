"use client";

import { Heart } from "lucide-react";
import { Movie, MovieDetails } from "@/app/types/tmdb";
import { FavoriteMovie } from "@/app/types/tmdb";
import { useState } from "react";
import { useFavorites } from "@/app/contexts/FavoritesContext";

interface FavoriteButtonProps {
  movie: Movie | MovieDetails;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export default function FavoriteButton({
  movie,
  size = "md",
  showLabel = false,
  className = "",
}: FavoriteButtonProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const [isAnimating, setIsAnimating] = useState(false);

  const favorite = isFavorite(movie.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const favoriteMovie: FavoriteMovie = {
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
      original_title: movie.original_title,
      overview: movie.overview,
      backdrop_path: movie.backdrop_path,
      vote_count: movie.vote_count,
      popularity: movie.popularity,
      adult: movie.adult,
      genre_ids: movie.genre_ids,
      original_language: movie.original_language,
      video: movie.video,
    };

    toggleFavorite(favoriteMovie);

    // Trigger animation
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const buttonSizeClasses = {
    sm: "p-1.5",
    md: "p-2",
    lg: "p-3",
  };

  return (
    <button
      onClick={handleClick}
      className={`group rounded-full cursor-pointer bg-background dark:bg-foreground
                 hover:bg-cyan-900 transition-all
                 ${
                   favorite
                     ? "bg-background dark:bg-foreground"
                     : "border-gray-700 hover:border-cyan-500"
                 }
                 ${buttonSizeClasses[size]}
                 ${isAnimating ? "scale-125" : "scale-100"}
                 ${className}`}
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      title={favorite ? "Remove from favorites" : "Add to favorites"}
    >
      <div className="flex items-center gap-2">
        <Heart
          className={`transition-all ${sizeClasses[size]} ${
            favorite
              ? "fill-cyan-500 text-cyan-500"
              : "text-cyan-500 group-hover:text-cyan-500"
          }`}
        />
        {showLabel && (
          <span className="text-sm font-medium">
            {favorite ? "Favorited" : "Favorite"}
          </span>
        )}
      </div>
    </button>
  );
}
