import { notFound } from "next/navigation";
import { getMovieGenres, searchMovies } from "@/app/lib/tmdb";
import FilterButton from "@/app/components/Buttons/FilterButton";
import MovieCards from "@/app/components/Cards/MovieCards";

interface PageProps {
  searchParams: Promise<{
    q?: string;
    sort_by?: string;
    genre?: string;
    year?: string;
    min_rating?: string;
  }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const { q } = params;

  if (!q || q.trim().length < 3) {
    notFound();
  }

  const [data, genresData] = await Promise.all([
    searchMovies(q),
    getMovieGenres(),
  ]);

  let movies = data.results;

  // Apply client-side filters to search results
  if (params.genre) {
    const genreId = parseInt(params.genre);
    movies = movies.filter((movie) => movie.genre_ids.includes(genreId));
  }

  if (params.year) {
    const year = parseInt(params.year);
    movies = movies.filter(
      (movie) =>
        movie.release_date &&
        new Date(movie.release_date).getFullYear() === year
    );
  }

  if (params.min_rating) {
    const minRating = parseFloat(params.min_rating);
    movies = movies.filter((movie) => movie.vote_average >= minRating);
  }

  // Apply sorting
  if (params.sort_by) {
    movies = [...movies].sort((a, b) => {
      switch (params.sort_by) {
        case "popularity.desc":
          return b.popularity - a.popularity;
        case "popularity.asc":
          return a.popularity - b.popularity;
        case "vote_average.desc":
          return b.vote_average - a.vote_average;
        case "vote_average.asc":
          return a.vote_average - b.vote_average;
        case "primary_release_date.desc":
          return (
            new Date(b.release_date || 0).getTime() -
            new Date(a.release_date || 0).getTime()
          );
        case "primary_release_date.asc":
          return (
            new Date(a.release_date || 0).getTime() -
            new Date(b.release_date || 0).getTime()
          );
        case "title.asc":
          return a.title.localeCompare(b.title);
        case "title.desc":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 md:px-12 py-20">
        {/* Header with Filter Button */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Search Results
            </h1>
            <p className="text-gray-400">
              Found {movies.length} results for &quot;{q}&quot;
            </p>
          </div>
          <FilterButton genres={genresData.genres} />
        </div>

        {movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {movies.map((movie) => (
              <MovieCards key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">
              No movies found for &quot;{q}&quot;
            </p>
            <p className="text-gray-500 mt-2">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
