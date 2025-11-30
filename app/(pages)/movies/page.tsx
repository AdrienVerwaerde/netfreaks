import FilterButton from "@/app/components/Buttons/FilterButton";
import MovieCards from "@/app/components/Cards/MovieCards";
import MovieCarousel from "@/app/components/MovieCarousel/MovieCarousel";
import Pagination from "@/app/components/Pagination/Pagination";
import ScrollToTopOnMount from "@/app/components/ScrollManager/ScrollToTop";
import {
  discoverMovies,
  DiscoverMoviesParams,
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
  }>;
}

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function page({ searchParams }: PageProps) {
  await delay(1000);

  const params = await searchParams;
  const currentPage = params.page ? parseInt(params.page) : 1;

  // Filter params for "All Movies" section
  const filterParams: DiscoverMoviesParams = {
    page: currentPage,
    sort_by: params.sort_by || "popularity.desc",
    with_genres: params.genre,
    primary_release_year: params.year ? parseInt(params.year) : undefined,
  };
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
    discoverMovies(filterParams),
  ]);
  const allMovies = allMoviesData.results.slice(0, 20);
  const hasActiveFilters =
    params.sort_by || params.genre || params.year || currentPage > 1;

  return (
    <main className="pt-6 bg-background dark:bg-foreground">
      <ScrollToTopOnMount />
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

      {/* Search Bar
      <section className="mb-8 w-full px-6 md:px-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="w-full sm:flex-1">
          <SearchBar />
        </div>
      </section> */}

      {/* Movies carousels */}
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

      {/* All Movies Section */}
      <section className="mb-12 w-full px-6 md:px-12">
        <div className="mt-8">
          <div className="flex justify-between items-end sm:items-center gap-4 mb-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">All Movies</h2>
              <p className="text-cyan-500 italic">
                {hasActiveFilters ? (
                  <>
                    Showing {(currentPage - 1) * 20 + 1} -{" "}
                    {Math.min(currentPage * 20, allMoviesData.total_results)} of{" "}
                    {allMoviesData.total_results.toLocaleString()} movies
                  </>
                ) : (
                  <>
                    Showing {(currentPage - 1) * 20 + 1} -{" "}
                    {Math.min(currentPage * 20, allMoviesData.total_results)} of{" "}
                    {allMoviesData.total_results.toLocaleString()} movies
                  </>
                )}
              </p>
            </div>
            <FilterButton genres={genresData.genres} />
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-4">
              {params.sort_by && params.sort_by !== "popularity.desc" && (
                <span className="px-3 py-1 bg-cyan-900 dark:bg-cyan-900/30 text-background rounded-full text-sm border border-cyan-700">
                  Sort:{" "}
                  {params.sort_by
                    .replace("_", " ")
                    .replace(".desc", " ↓")
                    .replace(".asc", " ↑")}
                </span>
              )}
              {params.genre && (
                <span className="px-3 py-1 bg-cyan-900 dark:bg-cyan-900/30 rounded-full text-sm text-background border border-cyan-700">
                  Genre:{" "}
                  {
                    genresData.genres.find(
                      (g) => g.id.toString() === params.genre
                    )?.name
                  }
                </span>
              )}
              {params.year && (
                <span className="px-3 py-1 bg-cyan-900 dark:bg-cyan-900/30 rounded-full text-sm text-background border border-cyan-700">
                  Year: {params.year}
                </span>
              )}
            </div>
          )}

          {/* Movies Grid */}
          {allMovies.length > 0 ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-5 gap-4 mb-8">
                {allMovies.map((movie) => (
                  <MovieCards key={movie.id} movie={movie} />
                ))}
              </div>

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={Math.min(allMoviesData.total_pages, 500)}
              />
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-gray-400">
                No movies found with these filters
              </p>
              <p className="text-gray-500 mt-2">
                Try adjusting your search criteria
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
