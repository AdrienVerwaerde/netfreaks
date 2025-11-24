import { notFound } from "next/navigation";
import { searchMovies } from "@/app/lib/tmdb";
import MovieCards from "@/app/components/Cards/MovieCards";

interface PageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function page({ searchParams }: PageProps) {
  const { q } = await searchParams;

  if (!q || q.trim().length < 3) {
    notFound();
  }

  const data = await searchMovies(q);
  const movies = data.results;

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 md:px-12 py-20">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Search Results
          </h1>
          <p className="text-gray-400">
            Found {data.total_results} results for &quot;{q}&quot;
          </p>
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
            <p className="text-gray-500 mt-2">Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
