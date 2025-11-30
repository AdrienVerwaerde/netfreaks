"use client";

import Image from "next/image";
import { Star, Calendar, Clock } from "lucide-react";
import { MovieDetails, CreditsResponse } from "@/app/types/tmdb";
import { getBackdropUrl, getPosterUrl, getProfileUrl } from "@/app/lib/tmdb";
import Button from "../Buttons/Button";
import FavoriteButton from "../Buttons/FavoriteButton";
import { useFavorites } from "@/app/contexts/FavoritesContext";

interface MovieDetailsCardProps {
  movie: MovieDetails;
  credits: CreditsResponse;
}

export default function MovieDetailsCard({
  movie,
  credits,
}: MovieDetailsCardProps) {
  // Get main cast
  const mainCast = credits.cast.slice(0, 10);

  // Get director
  const director = credits.crew.find((person) => person.job === "Director");

  // Format runtime
  const minutes = movie.runtime ?? 0;

  const { isFavorite } = useFavorites();

  const favorite = isFavorite(movie.id);

  return (
    <div className="relative min-h-screen">
      {/* Backdrop Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={getBackdropUrl(movie.backdrop_path)}
          alt={movie.title}
          fill
          quality={75}
          sizes="3xl"
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <Button variant="secondary" onClick={() => history.back()}>
            ⟵ Back
          </Button>
          {/* Main Card */}
          <div className="bg-background dark:bg-foreground/80 backdrop-blur-sm rounded-lg overflow-hidden shadow-2xl">
            {/* BLOCK 1 - Intro */}
            <div className="md:flex">
              {/* Poster */}
              <div className="md:w-1/3 relative aspect-[2/3]">
                <Image
                  src={getPosterUrl(movie.poster_path, "w500")}
                  alt={movie.title}
                  fill
                  quality={75}
                  className="object-cover"
                />
              </div>
              {/* Favorite Button */}
              <div className="z-10 absolute top-2 right-2">
                <FavoriteButton movie={movie} size="md" />
              </div>
              <div className="md:w-2/3 p-8 space-y-6">
                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold">
                  {movie.title}
                </h1>
                {/* Director */}
                {director && (
                  <p className="text-sm text-gray-400">
                    Directed by{" "}
                    <span className="text-cyan-500 text-sm">
                      {director.name}
                    </span>
                  </p>
                )}
                {/* Meta Info */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-300">
                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">
                      {movie.vote_average.toFixed(1)}
                    </span>
                    <span className="text-gray-400">
                      ({movie.vote_count.toLocaleString()} votes)
                    </span>
                  </div>
                  {/* Release Date */}
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>
                      {new Date(movie.release_date).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }
                      )}
                    </span>
                  </div>
                  {/* Runtime */}
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span>{minutes}m</span>
                  </div>
                </div>

                {/* BLOCK 2 -Genres */}
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-cyan-500/90 text-background rounded-full text-sm font-semibold"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
                {/* Tagline */}
                {movie.tagline && (
                  <p className="text-lg italic text-gray-500 dark:text-gray-300">
                    {movie.tagline}
                  </p>
                )}
                {/* Overview */}
                <div>
                  <h2 className="text-2xl font-semibold mb-2">Overview</h2>
                  <p className="text-gray-300 leading-relaxed text-gray-500 dark:text-gray-300">
                    {movie.overview}
                  </p>
                </div>
              </div>
            </div>

            {/* BLOCK 3 - Cast */}
            <div className="p-4">
              <h2 className="text-2xl font-semibold mb-4">Cast</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {mainCast.map((actor) => (
                  <div key={actor.id} className="text-center">
                    <div className="relative aspect-[2/3] mb-2 rounded-md overflow-hidden">
                      <Image
                        src={getProfileUrl(actor.profile_path, "w185")}
                        alt={actor.name}
                        fill
                        sizes="3xl"
                        className="object-cover"
                      />
                    </div>
                    <p className="text-sm font-medium truncate">{actor.name}</p>
                    <p className="text-xs text-cyan-500/95 truncate">
                      {actor.character}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
