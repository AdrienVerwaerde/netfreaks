"use client";

import MovieCards from "@/app/components/Cards/MovieCards";
import { useFavorites } from "@/app/contexts/FavoritesContext";
import { HeartCrack } from "lucide-react";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <main className="pt-6 bg-background dark:bg-foreground h-[90vh]">
      <section className="mb-12 w-full px-6 md:px-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-3xl md:text-4xl ">My Favorites</h1>
          </div>
          <p className="text-cyan-500 italic">
            {favorites.length === 0
              ? ""
              : `You have ${favorites.length} favorite ${
                  favorites.length === 1 ? "movie" : "movies"
                }`}
          </p>
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {favorites.map((movie) => (
              <MovieCards key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <HeartCrack className="w-24 h-24 text-cyan-900/50 mb-4" />
            <p className="text-xl text-gray-500">No favorites yet</p>
          </div>
        )}
      </section>
    </main>
  );
}
