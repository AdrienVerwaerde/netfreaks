import MovieCarousel from "@/app/components/MovieCarousel/MovieCarousel";
import SearchBar from "@/app/components/SearchBar/SearchBar";
import {
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
} from "@/app/lib/tmdb";

export default async function Page() {
  const trendingMovies = await getTrendingMovies();
  const popularMovies = await getPopularMovies();
  const topRatedMovies = await getTopRatedMovies();

  return (
    <main>
      <section className="mb-8 w-full px-6 md:px-12">
        <div className="mb-8 border-b border-cyan-900">
          <h1 className="text-3xl font-bold font-[ScienceGothic]">
            Movies Catalogue
          </h1>
          <h3 className="text-xl uppercase font-semibold text-cyan-500">
            1M+ movies available
          </h3>
          <h3 className="italic mb-6">
            You shall find what you are looking for
          </h3>
        </div>
      </section>
      <section className="mb-8 w-full px-6 md:px-12">
        <SearchBar />
      </section>
      <section className="mb-12 w-full px-6 md:px-12">
        <h2 className="text-3xl font-bold mb-4">Trending Movies</h2>
        <MovieCarousel movies={trendingMovies.results} itemsPerPage={5} />
      </section>
      <section className="mb-12 w-full px-6 md:px-12">
        <h2 className="text-3xl font-bold mb-4">Popular Movies</h2>
        <MovieCarousel movies={popularMovies.results} itemsPerPage={5} />
      </section>
      <section className="mb-12 w-full px-6 md:px-12">
        <h2 className="text-3xl font-bold mb-4">Top Rated Movies</h2>
        <MovieCarousel movies={topRatedMovies.results} itemsPerPage={5} />
      </section>
    </main>
  );
}
