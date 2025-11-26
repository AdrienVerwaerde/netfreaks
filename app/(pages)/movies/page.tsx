import FilterButton from "@/app/components/Buttons/FilterButton";
import MovieCards from "@/app/components/Cards/MovieCards";
import MovieCarousel from "@/app/components/MovieCarousel/MovieCarousel";
import SearchBar from "@/app/components/SearchBar/SearchBar";
import {
  discoverMovies,
  getMovieGenres,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
} from "@/app/lib/tmdb";

interface PageProps {
  searchParams: Promise<{
    page?: string;
    sort_by?: string;
    genre?: string;
    year?: string;
    min_rating?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const currentPage = params.page ? parseInt(params.page) : 1;
  const [
    trendingMovies,
    popularMovies,
    topRatedMovies,
    genresData,
    allMoviesData,
  ] = await Promise.all([
    getTrendingMovies(),
    getPopularMovies(),
    getTopRatedMovies(),
    getMovieGenres(),
    discoverMovies(),
  ]);
  const allMovies = allMoviesData.results.slice(0, 20);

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

      {/* Search Bar and Filter Button */}
      <section className="mb-8 w-full px-6 md:px-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="w-full sm:flex-1">
          <SearchBar />
        </div>
        <FilterButton genres={genresData.genres} />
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

      <section className="mb-12 w-full px-6 md:px-12">
        <h2 className="text-3xl font-bold mb-2">All Movies</h2>
        <p className="text-gray-400">
          Showing {(currentPage - 1) * 20 + 1} -{" "}
          {Math.min(currentPage * 20, allMoviesData.total_results)} of{" "}
          {allMoviesData.total_results.toLocaleString()} movies
        </p>
        {/* Movies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-5 gap-4 mb-8">
          {allMovies.map((movie) => (
            <MovieCards key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </main>
  );
}
