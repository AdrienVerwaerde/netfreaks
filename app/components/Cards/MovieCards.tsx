"use client";

import { getPosterUrl } from "@/app/lib/tmdb";
import { Movie } from "@/app/types/tmdb";
import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "../Buttons/FavoriteButton";
import { useFavorites } from "@/app/contexts/FavoritesContext";
interface MovieCardsProps {
  movie: Movie;
}

export default function MovieCards({ movie }: MovieCardsProps) {
  const { isFavorite } = useFavorites();

  const favorite = isFavorite(movie.id);

  return (
    <Link href={`/movies/${movie.id}`}>
      <div key={movie.id} className="group cursor-pointer">
        <div className="relative aspect-[2/3] overflow-hidden rounded-md">
          <Image
            src={getPosterUrl(movie.poster_path)}
            alt={movie.title}
            fill
            sizes="3xl"
            className="object-cover transition-transform group-hover:scale-110"
          />
          {/* Favorite Button */}
          <div
            className={`absolute top-2 right-2 transition-opacity ${
              favorite
                ? "opacity-100"
                : "opacity-100 md:opacity-0 group-hover:opacity-100"
            }`}
          >
            <FavoriteButton movie={movie} size="sm" />
          </div>
        </div>
        <h3 className="mt-2 text-sm truncate text-foreground dark:text-background">
          {movie.title}
        </h3>
      </div>
    </Link>
  );
}
