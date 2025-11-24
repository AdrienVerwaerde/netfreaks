import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getMovieDetails,
  getMovieCredits,
  getBackdropUrl,
  getPosterUrl,
  getProfileUrl,
} from "@/app/lib/tmdb";
import { Star, Calendar, Clock } from "lucide-react";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function page({ params }: PageProps) {
  const { id } = await params;
  const movieId = parseInt(id);

  if (isNaN(movieId)) {
    notFound();
  }

  // Fetch movie data
  const [movie, credits] = await Promise.all([
    getMovieDetails(movieId),
    getMovieCredits(movieId),
  ]);

  // Get main cast (first 10)
  const mainCast = credits.cast.slice(0, 10);

  // Format runtime
  const hours = Math.floor(movie.runtime ?? 0) / 60;
  const minutes = (movie.runtime ?? 0) % 60;

  return (
    <div className="relative min-h-screen">
      {/* Backdrop Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={getBackdropUrl(movie.backdrop_path)}
          alt={movie.title}
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Main Card */}
          <div className="bg-black/80 backdrop-blur-sm rounded-lg overflow-hidden shadow-2xl">
            <div className="md:flex">
              {/* Poster */}
              <div className="md:w-1/3 relative aspect-[2/3]">
                <Image
                  src={getPosterUrl(movie.poster_path, "w500")}
                  alt={movie.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Details */}
              <div className="md:w-2/3 p-8 space-y-6">
                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold">
                  {movie.title}
                </h1>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-300">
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
                    <span>
                      {hours}h {minutes}m
                    </span>
                  </div>
                </div>

                {/* Genres */}
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-red-600/80 rounded-full text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>

                {/* Tagline */}
                {movie.tagline && (
                  <p className="text-lg italic text-gray-300">
                    {movie.tagline}
                  </p>
                )}

                {/* Overview */}
                <div>
                  <h2 className="text-2xl font-semibold mb-2">Overview</h2>
                  <p className="text-gray-300 leading-relaxed">
                    {movie.overview}
                  </p>
                </div>

                {/* Cast */}
                <div>
                  <h2 className="text-2xl font-semibold mb-4">Cast</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                    {mainCast.map((actor) => (
                      <div key={actor.id} className="text-center">
                        <div className="relative aspect-[2/3] mb-2 rounded-md overflow-hidden">
                          <Image
                            src={getProfileUrl(actor.profile_path, "w185")}
                            alt={actor.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <p className="text-sm font-medium truncate">
                          {actor.name}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {actor.character}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Info */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700">
                  <div>
                    <p className="text-sm text-gray-400">Status</p>
                    <p className="font-medium">{movie.status}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Budget</p>
                    <p className="font-medium">
                      {movie.budget > 0
                        ? `$${movie.budget.toLocaleString()}`
                        : "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Revenue</p>
                    <p className="font-medium">
                      {movie.revenue > 0
                        ? `$${movie.revenue.toLocaleString()}`
                        : "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Original Language</p>
                    <p className="font-medium uppercase">
                      {movie.original_language}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
