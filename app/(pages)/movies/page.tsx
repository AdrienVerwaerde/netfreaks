import MovieCards from "@/app/components/Cards/MovieCards";
import { getTrendingMovies } from "@/app/lib/tmdb";

export default async function page() {
  const trendingMovies = await getTrendingMovies();

  return (
    <section className="mb-12 w-full px-6 md:px-12">
      <h2 className="text-3xl font-bold mb-4">Trending Movies</h2>
      <div className="flex grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {trendingMovies.results.map((movie) => (
          <MovieCards movie={movie} key={movie.id} />
        ))}
      </div>
    </section>
  );
}
